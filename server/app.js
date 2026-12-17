import express from 'express';
import { getDb } from './db.js';
import { FORM_TYPES, cleanSubmission } from './forms.js';
import { nextCode, pkDateParts } from './ids.js';
import { checkCredentials, setSession, clearSession, currentAdmin, requireAdmin } from './auth.js';

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', true);
app.use(express.json({ limit: '20kb' }));
app.use('/api', (req, res, next) => {
  res.setHeader('Cache-Control', 'no-store');
  next();
});

const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const clientIp = (req) =>
  String(req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown').split(',')[0].trim();

// Simple rate limit stored in MongoDB (works across serverless instances).
// Hits older than 15 minutes are removed automatically by a TTL index.
async function tooMany(db, key, max, windowMin) {
  const since = new Date(Date.now() - windowMin * 60 * 1000);
  const count = await db.collection('rateHits').countDocuments({ key, createdAt: { $gte: since } });
  return count >= max;
}
const hit = (db, key) => db.collection('rateHits').insertOne({ key, createdAt: new Date() });

const toItem = (doc) => ({
  code: doc.code,
  type: doc.type,
  name: doc.name,
  email: doc.email,
  phone: doc.phone,
  data: doc.data,
  createdAt: doc.createdAt,
});

/* ---------------- public: form submissions ---------------- */

app.post('/api/forms/:type', wrap(async (req, res) => {
  const { type } = req.params;
  const form = FORM_TYPES[type];
  if (!form) return res.status(404).json({ error: 'Unknown form' });

  const { data, errors } = cleanSubmission(type, req.body);
  if (errors) return res.status(400).json({ error: 'Invalid form data', fields: errors });

  const db = await getDb();
  const key = `form:${clientIp(req)}`;
  if (await tooMany(db, key, 10, 10)) {
    return res.status(429).json({ error: 'Too many submissions. Please try again in a few minutes.' });
  }
  await hit(db, key);

  const now = new Date();
  const { year, month, day, dateKey } = pkDateParts(now);
  const code = await nextCode(db, form.letter, dateKey);
  await db.collection('submissions').insertOne({
    code,
    type,
    data,
    name: data[form.nameField],
    email: data.email,
    phone: data.phone,
    year,
    month,
    day,
    dateKey,
    createdAt: now,
  });
  res.status(201).json({ ok: true, code });
}));

/* ---------------- admin: login ---------------- */

app.post('/api/admin/login', wrap(async (req, res) => {
  const db = await getDb();
  const key = `login:${clientIp(req)}`;
  if (await tooMany(db, key, 5, 15)) {
    return res.status(429).json({ error: 'Too many failed attempts. Please wait 15 minutes and try again.' });
  }
  const { username, password } = req.body || {};
  if (!checkCredentials(username, password)) {
    await hit(db, key);
    return res.status(401).json({ error: 'Wrong username or password.' });
  }
  await db.collection('rateHits').deleteMany({ key });
  setSession(req, res, process.env.ADMIN_USERNAME);
  res.json({ ok: true, username: process.env.ADMIN_USERNAME });
}));

app.post('/api/admin/logout', (req, res) => {
  clearSession(req, res);
  res.json({ ok: true });
});

app.get('/api/admin/me', (req, res) => {
  const admin = currentAdmin(req);
  if (!admin) return res.status(401).json({ error: 'Not logged in' });
  res.json({ username: admin });
});

/* ---------------- admin: data ---------------- */

app.use('/api/admin', requireAdmin);

app.get('/api/admin/stats', wrap(async (req, res) => {
  const db = await getDb();
  const col = db.collection('submissions');
  const now = pkDateParts();
  const isThis = (conds) => ({ $sum: { $cond: [{ $and: conds }, 1, 0] } });
  const [groups, years, recent] = await Promise.all([
    col.aggregate([
      {
        $group: {
          _id: '$type',
          total: { $sum: 1 },
          thisYear: isThis([{ $eq: ['$year', now.year] }]),
          thisMonth: isThis([{ $eq: ['$year', now.year] }, { $eq: ['$month', now.month] }]),
          today: isThis([{ $eq: ['$dateKey', now.dateKey] }]),
          latest: { $max: '$createdAt' },
        },
      },
    ]).toArray(),
    col.distinct('year'),
    col.find().sort({ createdAt: -1 }).limit(8).toArray(),
  ]);

  const byType = {};
  for (const type of Object.keys(FORM_TYPES)) {
    const g = groups.find((x) => x._id === type) || {};
    byType[type] = { total: g.total || 0, thisYear: g.thisYear || 0, thisMonth: g.thisMonth || 0, today: g.today || 0, latest: g.latest || null };
  }
  const sum = (k) => Object.values(byType).reduce((n, t) => n + t[k], 0);
  res.json({
    byType,
    all: { total: sum('total'), thisYear: sum('thisYear'), thisMonth: sum('thisMonth'), today: sum('today') },
    years: years.sort((a, b) => b - a),
    recent: recent.map(toItem),
    now: { year: now.year, month: now.month },
  });
}));

const escapeRx = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function buildFilter(query) {
  const filter = {};
  if (query.type && query.type !== 'all') {
    if (!FORM_TYPES[query.type]) return null;
    filter.type = query.type;
  }
  if (query.year) filter.year = Number(query.year);
  if (query.month) filter.month = Number(query.month);
  const q = String(query.q || '').trim().slice(0, 100);
  if (q) {
    const rx = new RegExp(escapeRx(q), 'i');
    filter.$or = [{ code: rx }, { name: rx }, { email: rx }, { phone: rx }];
  }
  return filter;
}

app.get('/api/admin/submissions', wrap(async (req, res) => {
  const filter = buildFilter(req.query);
  if (!filter) return res.status(404).json({ error: 'Unknown form' });
  const limit = Math.min(Math.max(Number(req.query.limit) || 50, 1), 100);
  const page = Math.max(Number(req.query.page) || 1, 1);
  const col = (await getDb()).collection('submissions');
  const [items, total] = await Promise.all([
    col.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).toArray(),
    col.countDocuments(filter),
  ]);
  res.json({ items: items.map(toItem), total, page, pages: Math.max(Math.ceil(total / limit), 1) });
}));

const TZ = 'Asia/Karachi';
const fmtDate = (d) => new Date(d).toLocaleString('en-GB', { timeZone: TZ, dateStyle: 'medium', timeStyle: 'short' });

function csvCell(value) {
  let s = String(value ?? '');
  // Stop spreadsheet apps from running a cell as a formula.
  if (/^[=@\t\r]/.test(s) || /^[+-][^\d\s]/.test(s)) s = `'${s}`;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

app.get('/api/admin/export', wrap(async (req, res) => {
  const filter = buildFilter(req.query);
  if (!filter) return res.status(404).json({ error: 'Unknown form' });
  const docs = await (await getDb()).collection('submissions').find(filter).sort({ createdAt: -1 }).limit(20000).toArray();

  const types = filter.type ? [filter.type] : Object.keys(FORM_TYPES);
  const columns = [];
  for (const t of types) {
    for (const [key, label] of Object.entries(FORM_TYPES[t].fields)) {
      if (!columns.some((c) => c.key === key)) columns.push({ key, label });
    }
  }
  const header = ['Reference ID', 'Form', 'Date (Pakistan time)', ...columns.map((c) => c.label)];
  const rows = docs.map((d) => [d.code, FORM_TYPES[d.type]?.title || d.type, fmtDate(d.createdAt), ...columns.map((c) => d.data?.[c.key] ?? '')]);
  const csv = [header, ...rows].map((r) => r.map(csvCell).join(',')).join('\r\n');

  const name = `ehd-${filter.type || 'all'}-submissions${filter.year ? `-${filter.year}` : ''}.csv`;
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="${name}"`);
  res.send(`﻿${csv}`); // BOM so Excel reads Urdu/special characters correctly
}));

app.get('/api/admin/submissions/:code', wrap(async (req, res) => {
  const doc = await (await getDb()).collection('submissions').findOne({ code: req.params.code });
  if (!doc) return res.status(404).json({ error: 'Not found' });
  res.json(toItem(doc));
}));

app.delete('/api/admin/submissions/:code', wrap(async (req, res) => {
  const { deletedCount } = await (await getDb()).collection('submissions').deleteOne({ code: req.params.code });
  if (!deletedCount) return res.status(404).json({ error: 'Not found' });
  res.json({ ok: true });
}));

/* ---------------- fallbacks ---------------- */

app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON' });
  res.status(500).json({ error: 'Server error. Please try again.' });
});

export default app;

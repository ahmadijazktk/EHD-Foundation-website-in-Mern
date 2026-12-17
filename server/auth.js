import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';

// The admin username, password and signing secret live only in environment variables
// (Vercel → Project → Settings → Environment Variables), never in the code.
const COOKIE = 'ehd_admin';
const SESSION_HOURS = 12;

const sha = (s) => crypto.createHash('sha256').update(String(s)).digest();
const safeEqual = (a, b) => crypto.timingSafeEqual(sha(a), sha(b));

export function checkCredentials(username, password) {
  const { ADMIN_USERNAME, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_USERNAME || !ADMIN_PASSWORD) throw new Error('ADMIN_USERNAME / ADMIN_PASSWORD are not set');
  // Compare both, always, so the response time does not reveal which one was wrong.
  const userOk = safeEqual(username ?? '', ADMIN_USERNAME);
  const passOk = safeEqual(password ?? '', ADMIN_PASSWORD);
  return userOk && passOk;
}

function secret() {
  const s = process.env.JWT_SECRET;
  if (!s || s.length < 32) throw new Error('JWT_SECRET is not set (needs 32+ characters)');
  return s;
}

function cookieOptions(req) {
  const secure = req.secure || req.headers['x-forwarded-proto'] === 'https';
  return `Path=/api; HttpOnly; SameSite=Strict${secure ? '; Secure' : ''}`;
}

export function setSession(req, res, username) {
  const token = jwt.sign({ sub: username }, secret(), { expiresIn: `${SESSION_HOURS}h` });
  res.setHeader('Set-Cookie', `${COOKIE}=${token}; Max-Age=${SESSION_HOURS * 3600}; ${cookieOptions(req)}`);
}

export function clearSession(req, res) {
  res.setHeader('Set-Cookie', `${COOKIE}=; Max-Age=0; ${cookieOptions(req)}`);
}

function readToken(req) {
  const header = req.headers.cookie || '';
  const match = header.split(/;\s*/).find((c) => c.startsWith(`${COOKIE}=`));
  return match ? match.slice(COOKIE.length + 1) : null;
}

export function currentAdmin(req) {
  const token = readToken(req);
  if (!token) return null;
  try {
    const payload = jwt.verify(token, secret());
    // A username change in the settings logs everyone out.
    return payload.sub === process.env.ADMIN_USERNAME ? payload.sub : null;
  } catch {
    return null;
  }
}

export function requireAdmin(req, res, next) {
  const admin = currentAdmin(req);
  if (!admin) return res.status(401).json({ error: 'Not logged in' });
  req.admin = admin;
  next();
}

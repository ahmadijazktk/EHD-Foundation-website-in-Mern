import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, Navigate, useOutletContext, useParams, useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { adminApi } from './adminApi.js';
import { FORM_META, FORM_TYPES, MONTHS, fmtDay, fmtTime, fmtDateTime } from './meta.js';

/* ---------------- overview ---------------- */

export function Overview() {
  const { stats, statsError, refreshStats } = useOutletContext();
  const [open, setOpen] = useState(null);

  if (statsError) return <ErrorBox message={statsError} onRetry={refreshStats} />;
  if (!stats) return <div className="ad-center"><span className="ad-spin" aria-label="Loading" /></div>;

  const month = MONTHS[stats.now.month - 1];
  return (
    <>
      <header className="ad-head">
        <div>
          <h1>Overview</h1>
          <p>All form submissions from the website.</p>
        </div>
        <button type="button" className="ad-btn ad-btn-ghost" onClick={refreshStats}>Refresh</button>
      </header>

      <section className="ad-stats" aria-label="Totals">
        <div className="ad-stat ad-stat-all">
          <span className="ad-stat-ico"><Icon name="star" size={20} /></span>
          <span className="ad-stat-label">All Forms</span>
          <strong className="ad-stat-num">{stats.all.total}</strong>
          <span className="ad-stat-sub">{stats.all.thisMonth} in {month} · {stats.all.today} today</span>
        </div>
        {FORM_TYPES.map((t) => {
          const s = stats.byType[t];
          return (
            <Link key={t} to={`/admin/${t}`} className={`ad-stat ad-stat-${t}`}>
              <span className="ad-stat-ico"><Icon name={FORM_META[t].icon} size={20} /></span>
              <span className="ad-stat-label">{FORM_META[t].label} Forms</span>
              <strong className="ad-stat-num">{s.total}</strong>
              <span className="ad-stat-sub">{s.thisMonth} in {month} · {s.today} today</span>
              <span className="ad-stat-go">View entries <Icon name="arrow" size={14} /></span>
            </Link>
          );
        })}
      </section>

      <section className="ad-panel">
        <h2>Latest submissions</h2>
        {stats.recent.length === 0 ? (
          <p className="ad-empty">No submissions yet. They will appear here as soon as someone fills in a form.</p>
        ) : (
          <div className="ad-table-wrap">
            <table className="ad-table">
              <thead>
                <tr><th>Reference ID</th><th>Form</th><th>Name / Organization</th><th>Phone</th><th>Date</th></tr>
              </thead>
              <tbody>
                {stats.recent.map((item) => (
                  <tr key={item.code} onClick={() => setOpen(item)} tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && setOpen(item)}>
                    <td><code className="ad-code">{item.code}</code></td>
                    <td><span className={`ad-tag ad-tag-${item.type}`}>{FORM_META[item.type]?.label}</span></td>
                    <td>{item.name}</td>
                    <td>{item.phone}</td>
                    <td className="ad-muted">{fmtDateTime(item.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {open && <EntryModal item={open} onClose={() => setOpen(null)} onDeleted={() => { setOpen(null); refreshStats(); }} />}
    </>
  );
}

/* ---------------- one form's entries ---------------- */

const PAGE_SIZE = 50;

export function FormList() {
  const { type } = useParams();
  const { stats, refreshStats, handleError } = useOutletContext();
  const [params, setParams] = useSearchParams();
  const year = params.get('year') || '';
  const month = params.get('month') || '';
  const q = params.get('q') || '';

  const [search, setSearch] = useState(q);
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [open, setOpen] = useState(null);
  const [exporting, setExporting] = useState(false);
  const requestId = useRef(0);

  const meta = FORM_META[type];

  const setParam = useCallback((key, value) => {
    setParams((p) => {
      const next = new URLSearchParams(p);
      if (value) next.set(key, value); else next.delete(key);
      if (key === 'year' && !value) next.delete('month');
      return next;
    }, { replace: true });
  }, [setParams]);

  // Search as you type (after a short pause).
  useEffect(() => { setSearch(q); }, [q, type]);
  useEffect(() => {
    const t = setTimeout(() => { if (search.trim() !== q) setParam('q', search.trim()); }, 350);
    return () => clearTimeout(t);
  }, [search, q, setParam]);

  const load = useCallback(async (pageNo) => {
    const id = ++requestId.current;
    setLoading(true);
    setError('');
    try {
      const r = await adminApi.list({ type, year, month, q, page: pageNo, limit: PAGE_SIZE });
      if (id !== requestId.current) return; // a newer request has started
      setItems((prev) => (pageNo === 1 ? r.items : [...prev, ...r.items]));
      setTotal(r.total);
      setPage(r.page);
      setPages(r.pages);
    } catch (err) {
      if (id === requestId.current) setError(handleError(err));
    } finally {
      if (id === requestId.current) setLoading(false);
    }
  }, [type, year, month, q, handleError]);

  useEffect(() => { if (meta) load(1); }, [load, meta]);

  if (!meta) return <Navigate to="/admin" replace />;

  const exportCsv = async () => {
    setExporting(true);
    try {
      await adminApi.downloadCsv({ type, year, month, q });
    } catch (err) {
      alert(handleError(err));
    } finally {
      setExporting(false);
    }
  };

  const onDeleted = (code) => {
    setOpen(null);
    setItems((list) => list.filter((i) => i.code !== code));
    setTotal((n) => n - 1);
    refreshStats();
  };

  const years = stats?.years?.length ? stats.years : [new Date().getFullYear()];
  const filtered = Boolean(year || month || q);

  // Group entries under a heading per day (the list is already newest first).
  const groups = [];
  for (const item of items) {
    const day = fmtDay(item.createdAt);
    const last = groups[groups.length - 1];
    if (last?.day === day) last.items.push(item); else groups.push({ day, items: [item] });
  }

  return (
    <>
      <header className="ad-head">
        <div>
          <h1><span className={`ad-head-ico ad-tag-${type}`}><Icon name={meta.icon} size={20} /></span>{meta.title}</h1>
          <p>
            {stats ? <>{stats.byType[type].total} entries in total · IDs start with <code className="ad-code">HD-{meta.letter}-</code></> : ' '}
          </p>
        </div>
        <button type="button" className="ad-btn" onClick={exportCsv} disabled={exporting || total === 0}>
          {exporting ? 'Exporting…' : 'Export to Excel (CSV)'}
        </button>
      </header>

      <div className="ad-toolbar">
        <div className="ad-input ad-search">
          <Icon name="search" size={18} />
          <input
            type="search"
            placeholder="Search by reference ID, name, email or phone"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search entries"
          />
        </div>
        <select className="ad-select" value={year} onChange={(e) => setParam('year', e.target.value)} aria-label="Filter by year">
          <option value="">All years</option>
          {years.map((y) => <option key={y} value={y}>{y}</option>)}
        </select>
        <select className="ad-select" value={month} onChange={(e) => setParam('month', e.target.value)} aria-label="Filter by month" disabled={!year}>
          <option value="">{year ? 'All months' : 'Month (pick a year)'}</option>
          {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
        </select>
        {filtered && (
          <button type="button" className="ad-btn ad-btn-ghost" onClick={() => { setSearch(''); setParams({}, { replace: true }); }}>Clear filters</button>
        )}
      </div>

      <p className="ad-count" aria-live="polite">
        {loading && page === 1 ? 'Loading…' : `${total} ${total === 1 ? 'entry' : 'entries'}${filtered ? ' match your filters' : ''}`}
      </p>

      {error && <ErrorBox message={error} onRetry={() => load(1)} />}

      {!error && !loading && items.length === 0 && (
        <p className="ad-empty ad-panel">{filtered ? 'No entries match these filters.' : `No ${meta.label.toLowerCase()} forms yet.`}</p>
      )}

      {groups.map((g) => (
        <section key={g.day} className="ad-panel ad-day">
          <h2>{g.day}<span>{g.items.length} {g.items.length === 1 ? 'entry' : 'entries'}{g.items.length === PAGE_SIZE ? '+' : ''}</span></h2>
          <div className="ad-table-wrap">
            <table className="ad-table">
              <thead>
                <tr>
                  <th>Reference ID</th>
                  <th>{meta.nameLabel}</th>
                  <th>Email</th>
                  <th>Phone</th>
                  {meta.extra && <th>{meta.extra.label}</th>}
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {g.items.map((item) => (
                  <tr key={item.code} onClick={() => setOpen(item)} tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && setOpen(item)}>
                    <td><code className="ad-code">{item.code}</code></td>
                    <td className="ad-strong">{item.name}</td>
                    <td>{item.email}</td>
                    <td>{item.phone}</td>
                    {meta.extra && <td>{item.data?.[meta.extra.key]}</td>}
                    <td className="ad-muted">{fmtTime(item.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}

      {page < pages && !error && (
        <div className="ad-more">
          <button type="button" className="ad-btn ad-btn-ghost" onClick={() => load(page + 1)} disabled={loading}>
            {loading ? 'Loading…' : 'Load more'}
          </button>
        </div>
      )}

      {open && <EntryModal item={open} onClose={() => setOpen(null)} onDeleted={onDeleted} />}
    </>
  );
}

/* ---------------- entry details ---------------- */

function EntryModal({ item, onClose, onDeleted }) {
  const { handleError } = useOutletContext();
  const meta = FORM_META[item.type];
  const [copied, setCopied] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(item.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch { /* clipboard not available */ }
  };

  const remove = async () => {
    if (!window.confirm(`Delete ${item.code}? This cannot be undone.`)) return;
    setDeleting(true);
    try {
      await adminApi.remove(item.code);
      onDeleted(item.code);
    } catch (err) {
      alert(handleError(err));
      setDeleting(false);
    }
  };

  return (
    <div className="ad-modal-bg" onClick={onClose}>
      <div className="ad-modal" role="dialog" aria-modal="true" aria-labelledby="ad-modal-title" onClick={(e) => e.stopPropagation()}>
        <div className="ad-modal-head">
          <span className={`ad-tag ad-tag-${item.type}`}>{meta?.label} Form</span>
          <button type="button" ref={closeRef} className="ad-x" onClick={onClose} aria-label="Close"><Icon name="close" size={20} /></button>
        </div>
        <h2 id="ad-modal-title" className="ad-modal-title">
          <code className="ad-code ad-code-lg">{item.code}</code>
          <button type="button" className="ad-copy" onClick={copy}><Icon name={copied ? 'check' : 'copy'} size={15} />{copied ? 'Copied' : 'Copy'}</button>
        </h2>
        <p className="ad-muted">Submitted {fmtDateTime(item.createdAt)} (Pakistan time)</p>
        <dl className="ad-fields">
          {Object.entries(meta?.fields || {}).map(([key, label]) => (
            <div key={key}>
              <dt>{label}</dt>
              <dd>
                {key === 'email' ? <a href={`mailto:${item.data?.[key]}`}>{item.data?.[key]}</a>
                  : key === 'phone' ? <a href={`tel:${item.data?.[key]}`}>{item.data?.[key]}</a>
                  : item.data?.[key] || '-'}
              </dd>
            </div>
          ))}
        </dl>
        <div className="ad-modal-acts">
          <button type="button" className="ad-btn ad-btn-danger" onClick={remove} disabled={deleting}>{deleting ? 'Deleting…' : 'Delete entry'}</button>
          <button type="button" className="ad-btn" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

function ErrorBox({ message, onRetry }) {
  return (
    <div className="ad-error ad-error-box" role="alert">
      <Icon name="alert" size={18} />
      <span>{message}</span>
      {onRetry && <button type="button" className="ad-btn ad-btn-ghost" onClick={onRetry}>Try again</button>}
    </div>
  );
}

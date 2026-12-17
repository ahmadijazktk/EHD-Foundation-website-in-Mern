import { useCallback, useEffect, useState } from 'react';
import { Routes, Route, NavLink, Navigate, Outlet } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { adminApi } from './adminApi.js';
import { FORM_META, FORM_TYPES } from './meta.js';
import { Overview, FormList } from './Dashboard.jsx';
import './admin.css';

// Hidden admin dashboard, reached only by typing /admin. It is not linked anywhere
// on the site and asks search engines not to index it. Real protection is the
// login, which the server checks on every request.
function usePrivatePage() {
  useEffect(() => {
    const meta = Object.assign(document.createElement('meta'), { name: 'robots', content: 'noindex, nofollow' });
    document.head.appendChild(meta);
    const prevTitle = document.title;
    document.title = 'EHD Admin Dashboard';
    return () => { meta.remove(); document.title = prevTitle; };
  }, []);
}

export default function AdminApp() {
  usePrivatePage();
  const [user, setUser] = useState(undefined); // undefined = checking, null = logged out

  useEffect(() => {
    adminApi.me().then((r) => setUser(r.username)).catch(() => setUser(null));
  }, []);

  const logout = useCallback(async () => {
    await adminApi.logout().catch(() => {});
    setUser(null);
  }, []);
  const onUnauthorized = useCallback(() => setUser(null), []);

  if (user === undefined) return <div className="ad-center"><span className="ad-spin" aria-label="Loading" /></div>;
  if (!user) return <Login onLogin={setUser} />;

  return (
    <Routes>
      <Route element={<Shell user={user} onLogout={logout} onUnauthorized={onUnauthorized} />}>
        <Route index element={<Overview />} />
        <Route path=":type" element={<FormList />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>
    </Routes>
  );
}

/* ---------------- login ---------------- */

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password) { setError('Please enter your username and password.'); return; }
    setBusy(true);
    setError('');
    try {
      const r = await adminApi.login(username.trim(), password);
      onLogin(r.username);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <div className="ad-login">
      <form className="ad-login-card" onSubmit={submit} noValidate>
        <span className="ad-login-ico"><Icon name="lock" size={26} /></span>
        <h1>EHD Admin</h1>
        <p className="ad-login-sub">Sign in to view form submissions.</p>

        <label className="ad-label" htmlFor="ad-user">Username</label>
        <div className="ad-input">
          <Icon name="user" size={18} />
          <input id="ad-user" value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" autoFocus />
        </div>

        <label className="ad-label" htmlFor="ad-pass">Password</label>
        <div className="ad-input">
          <Icon name="lock" size={18} />
          <input id="ad-pass" type={show ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
          <button type="button" className="ad-show" onClick={() => setShow((s) => !s)}>{show ? 'Hide' : 'Show'}</button>
        </div>

        {error && <p className="ad-error" role="alert"><Icon name="alert" size={16} />{error}</p>}

        <button type="submit" className="ad-btn ad-btn-wide" disabled={busy}>
          {busy ? <><span className="ad-spin ad-spin-sm" />Signing in…</> : 'Sign in'}
        </button>
      </form>
    </div>
  );
}

/* ---------------- layout ---------------- */

function Shell({ user, onLogout, onUnauthorized }) {
  const [stats, setStats] = useState(null);
  const [statsError, setStatsError] = useState('');

  // Turns an API error into a message, and returns to the login screen if the session ended.
  const handleError = useCallback((err) => {
    if (err?.status === 401) onUnauthorized();
    return err?.message || 'Something went wrong.';
  }, [onUnauthorized]);

  const refreshStats = useCallback(() => {
    adminApi.stats()
      .then((s) => { setStats(s); setStatsError(''); })
      .catch((err) => setStatsError(handleError(err)));
  }, [handleError]);

  useEffect(() => { refreshStats(); }, [refreshStats]);

  return (
    <div className="ad">
      <aside className="ad-side">
        <div className="ad-brand">
          <span className="ad-brand-mark">EHD</span>
          <span>Admin Dashboard</span>
        </div>
        <nav className="ad-nav" aria-label="Dashboard">
          <NavLink to="/admin" end><Icon name="grid" size={18} /><span>Overview</span></NavLink>
          {FORM_TYPES.map((t) => (
            <NavLink key={t} to={`/admin/${t}`}>
              <Icon name={FORM_META[t].icon} size={18} />
              <span>{FORM_META[t].label}</span>
              {stats && <b className="ad-nav-count">{stats.byType[t].total}</b>}
            </NavLink>
          ))}
        </nav>
        <div className="ad-user">
          <span className="ad-user-name"><Icon name="user" size={16} />{user}</span>
          <button type="button" className="ad-logout" onClick={onLogout}>Log out</button>
        </div>
      </aside>
      <main className="ad-main">
        <Outlet context={{ stats, statsError, refreshStats, handleError }} />
      </main>
    </div>
  );
}

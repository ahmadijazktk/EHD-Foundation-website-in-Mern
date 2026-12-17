// Calls to the protected admin API. The login session is an HttpOnly cookie,
// so the browser sends it automatically and page scripts can never read it.
const BASE = `${import.meta.env.VITE_API_URL || ''}/api/admin`;

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(BASE + path, {
      ...options,
      headers: options.body ? { 'Content-Type': 'application/json' } : undefined,
    });
  } catch {
    throw new ApiError('Could not reach the server. Check your internet connection.', 0);
  }
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(json.error || `Request failed (${res.status})`, res.status);
  return json;
}

const query = (params) => {
  const clean = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== '' && v != null));
  return new URLSearchParams(clean).toString();
};

export const adminApi = {
  me: () => request('/me'),
  login: (username, password) => request('/login', { method: 'POST', body: JSON.stringify({ username, password }) }),
  logout: () => request('/logout', { method: 'POST' }),
  stats: () => request('/stats'),
  list: (params) => request(`/submissions?${query(params)}`),
  remove: (code) => request(`/submissions/${encodeURIComponent(code)}`, { method: 'DELETE' }),

  async downloadCsv(params) {
    const res = await fetch(`${BASE}/export?${query(params)}`);
    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      throw new ApiError(json.error || `Export failed (${res.status})`, res.status);
    }
    const blob = await res.blob();
    const name = /filename="([^"]+)"/.exec(res.headers.get('Content-Disposition') || '')?.[1] || 'ehd-submissions.csv';
    const url = URL.createObjectURL(blob);
    const a = Object.assign(document.createElement('a'), { href: url, download: name });
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  },
};

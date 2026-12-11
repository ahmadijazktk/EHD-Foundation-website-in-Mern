// Form submission client. Once the Express backend exists, set VITE_API_URL
// in client/.env and each form will POST to `${VITE_API_URL}/api/forms/<type>`.
const API_URL = import.meta.env.VITE_API_URL;

export async function submitForm(type, data) {
  if (!API_URL) {
    console.info(`[${type}] form submitted (no API configured yet):`, data);
    await new Promise((r) => setTimeout(r, 700));
    return { ok: true };
  }
  const res = await fetch(`${API_URL}/api/forms/${type}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json();
}

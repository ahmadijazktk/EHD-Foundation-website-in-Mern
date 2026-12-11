export function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).catch(() => fallback(text));
  }
  fallback(text);
  return Promise.resolve();
}

function fallback(text) {
  const x = document.createElement('textarea');
  x.value = text;
  document.body.appendChild(x);
  x.select();
  try { document.execCommand('copy'); } catch (e) { /* ignore */ }
  document.body.removeChild(x);
}

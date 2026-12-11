import { useEffect, useRef, useState } from 'react';
import { copyText } from '../utils/copy.js';
import Icon from './Icon.jsx';

// Copy-to-clipboard button. Icon only by default; pass `text` for a "Copy" / "Copied" label.
export default function CopyButton({ value, label, className = '', size = 13, text = false }) {
  const [ok, setOk] = useState(false);
  const t = useRef(null);
  useEffect(() => () => clearTimeout(t.current), []);
  const copy = () => copyText(value).finally(() => {
    setOk(true);
    clearTimeout(t.current);
    t.current = setTimeout(() => setOk(false), 1800);
  });
  return (
    <button type="button" className={`${className}${ok ? ' ok' : ''}`} onClick={copy} aria-label={ok ? `${label} copied` : `Copy ${label}`}>
      <Icon name={ok ? 'check' : 'copy'} size={size} />
      {text && <span>{ok ? 'Copied' : 'Copy'}</span>}
    </button>
  );
}

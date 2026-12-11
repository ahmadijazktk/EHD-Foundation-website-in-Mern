import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

// Full-screen photo viewer (styles: .eg-lb* in styles/gallery.css).
// photos: [{ src, thumb }]. Used by the Gallery and the project pages.
const Svg = ({ d, ...p }) => <svg viewBox="0 0 24 24" aria-hidden="true" {...p}><path d={d} /></svg>;

export default function Lightbox({ photos, index, onClose, onStep, onJump }) {
  const n = photos.length;
  const src = photos[index].src;
  const [loaded, setLoaded] = useState(false);
  const closeRef = useRef(null);
  const thumbsRef = useRef(null);
  const x0 = useRef(null);

  useEffect(() => { setLoaded(false); }, [src]);

  // lock scroll + focus management
  useEffect(() => {
    const prev = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => { document.body.style.overflow = ''; prev?.focus?.(); };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose, onStep]);

  // preload neighbours, keep active thumbnail in view
  useEffect(() => {
    [index + 1, index - 1].forEach((i) => { const im = new Image(); im.src = photos[(i + n) % n].src; });
    const active = thumbsRef.current?.querySelector('.on');
    if (active) {
      const strip = thumbsRef.current;
      strip.scrollTo({ left: active.offsetLeft - strip.clientWidth / 2 + active.clientWidth / 2, behavior: 'smooth' });
    }
  }, [index, n, photos]);

  return createPortal(
    <div
      className="eg-lb"
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      onClick={(e) => { if (e.target === e.currentTarget || e.target.classList.contains('eg-lb-stage')) onClose(); }}
      onTouchStart={(e) => { x0.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (x0.current === null) return;
        const d = e.changedTouches[0].clientX - x0.current;
        if (Math.abs(d) > 50) onStep(d < 0 ? 1 : -1);
        x0.current = null;
      }}
    >
      <div className="eg-lb-top">
        <span className="eg-lb-cnt" aria-live="polite">{String(index + 1).padStart(2, '0')} <small>/ {n}</small></span>
        <span className="eg-lb-brand">EHD Foundation · Gallery</span>
        <button ref={closeRef} type="button" className="eg-lb-btn" aria-label="Close" onClick={onClose}><Svg d="M6 6l12 12M18 6 6 18" /></button>
      </div>

      <div className="eg-lb-stage">
        {!loaded && <span className="eg-lb-spin" aria-hidden="true" />}
        <img key={src} src={src} alt={`EHD Foundation photo ${index + 1} of ${n}`} className={loaded ? 'ld' : ''} onLoad={() => setLoaded(true)} />
        <button type="button" className="eg-lb-btn eg-lb-prev" aria-label="Previous photo" onClick={() => onStep(-1)}><Svg d="m15 5-7 7 7 7" /></button>
        <button type="button" className="eg-lb-btn eg-lb-next" aria-label="Next photo" onClick={() => onStep(1)}><Svg d="m9 5 7 7-7 7" /></button>
      </div>

      <div className="eg-lb-thumbs" ref={thumbsRef}>
        {photos.map((p, i) => (
          <button key={p.src} type="button" className={i === index ? 'on' : ''} aria-label={`Show photo ${i + 1}`} aria-current={i === index} onClick={() => onJump(i)}>
            <img src={p.thumb} alt="" loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
    </div>,
    document.body
  );
}

import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { GALLERY_PHOTOS, HERO_TILES, STORIES } from '../data/gallery.js';
import { usePageTitle } from '../hooks/usePageTitle.js';
import Lightbox from '../components/Lightbox.jsx';

const STEP = 24;
const Brush = () => (
  <svg className="eg-brush" viewBox="0 0 120 14" aria-hidden="true">
    <path d="M3 9 C30 3,70 4,117 6 C80 8,40 11,10 12" fill="none" stroke="#AB4987" strokeWidth="5" strokeLinecap="round" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* HERO (unchanged from the template, incl. the hover pop-up)          */
/* ------------------------------------------------------------------ */
function useHeroPop(colRef) {
  useEffect(() => {
    const col = colRef.current;
    const pop = document.createElement('div');
    pop.className = 'eg-pop';
    pop.setAttribute('aria-hidden', 'true');
    document.body.appendChild(pop);
    let cT = null, hideT = null;

    const place = () => {
      if (!cT) return;
      const r = cT.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight, m = 16;
      const x = Math.max(m, Math.min(r.left + r.width / 2 - w / 2, window.innerWidth - w - m));
      const y = Math.max(m, Math.min(r.top + r.height / 2 - h / 2, window.innerHeight - h - m));
      pop.style.left = `${x}px`;
      pop.style.top = `${y}px`;
    };
    const on = (t) => {
      clearTimeout(hideT);
      if (cT === t) { pop.classList.add('on'); return; }
      cT = t;
      const im = new Image();
      im.alt = '';
      im.onload = place;
      im.src = t.getAttribute('data-full');
      pop.innerHTML = '';
      pop.appendChild(im);
      pop.classList.add('on');
      place();
    };
    const off = () => { cT = null; pop.classList.remove('on'); };
    const tile = (e) => (e.target.closest ? e.target.closest('[data-pop]') : null);

    const over = (e) => { const t = tile(e); if (t) on(t); };
    const out = (e) => { const t = tile(e); if (t && !(e.relatedTarget && t.contains(e.relatedTarget))) off(); };
    const tStart = (e) => { const t = tile(e); if (t) on(t); };
    const tEnd = () => { hideT = setTimeout(off, 1800); };

    col.addEventListener('mouseover', over);
    col.addEventListener('mouseout', out);
    col.addEventListener('focusin', over);
    col.addEventListener('focusout', off);
    col.addEventListener('touchstart', tStart, { passive: true });
    col.addEventListener('touchend', tEnd);
    window.addEventListener('scroll', off, { passive: true });
    return () => {
      clearTimeout(hideT);
      col.removeEventListener('mouseover', over);
      col.removeEventListener('mouseout', out);
      col.removeEventListener('focusin', over);
      col.removeEventListener('focusout', off);
      col.removeEventListener('touchstart', tStart);
      col.removeEventListener('touchend', tEnd);
      window.removeEventListener('scroll', off);
      pop.remove();
    };
  }, [colRef]);
}

function GalleryHero() {
  const colRef = useRef(null);
  useHeroPop(colRef);
  return (
    <section className="eg-hero" aria-label="Gallery">
      <div className="eg-hg">
        <div className="eg-ht">
          <nav className="eg-cr" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><b>Gallery</b></nav><br />
          <span className="eg-eye">EHD Foundation</span>
          <h1><span>Gallery</span></h1>
          <p>Moments from our work on the ground: education, healthcare, clean water and relief for communities across Pakistan.</p>
          <div className="eg-acts"><a className="eg-b" href="#moments">Explore Moments</a><a className="eg-b gh" href="#stories">Watch Stories</a></div>
        </div>
        <div className="eg-col" ref={colRef}>
          <span className="eg-ring" aria-hidden="true" />
          {HERO_TILES.map((t) => (
            <div key={t.cls} className={t.cls} data-pop="" data-full={t.src} tabIndex={0}><img src={t.src} alt={t.alt} /></div>
          ))}
          <aside className="eg-seal">
            <i><svg viewBox="0 0 24 24"><path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z" /><path d="m9 12 2.2 2.2L15.5 10" /></svg></i>
            <span><b>Registered Trust</b><small>Serving since 2002</small></span>
          </aside>
        </div>
      </div>
      <svg className="eg-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,50 C240,10 520,70 800,45 C1060,22 1250,12 1440,38 L1440,80 L0,80 Z" />
      </svg>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* MOMENTS – photo showcase                                            */
/* ------------------------------------------------------------------ */
function Tile({ photo, index, delay, onOpen, onFail }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <button
      type="button"
      className={`eg-it${loaded ? ' ld' : ''}`}
      style={{ animationDelay: `${delay}ms` }}
      aria-label={`Open photo ${index + 1}`}
      onClick={() => onOpen(index)}
    >
      <img loading="lazy" decoding="async" src={photo.thumb} alt={`EHD Foundation photo ${index + 1}`} onLoad={() => setLoaded(true)} onError={() => onFail(photo.src)} />
      <span className="eg-num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      <span className="eg-zm" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6" /><path d="m20 20-4-4M11 8v6M8 11h6" /></svg></span>
    </button>
  );
}

const LAYOUTS = [
  { id: 'masonry', label: 'Masonry', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="10" rx="1.5" /><rect x="14" y="3" width="7" height="6" rx="1.5" /><rect x="3" y="16" width="7" height="5" rx="1.5" /><rect x="14" y="12" width="7" height="9" rx="1.5" /></svg> },
  { id: 'grid', label: 'Grid', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg> },
];

function readLayout() {
  try { return localStorage.getItem('eg-layout') === 'grid' ? 'grid' : 'masonry'; } catch { return 'masonry'; }
}

function Moments({ photos, onOpen, onFail }) {
  const [shown, setShown] = useState(STEP);
  const [layout, setLayout] = useState(readLayout);
  const visible = photos.slice(0, shown);
  const total = photos.length;
  const done = shown >= total;

  const pick = (id) => {
    setLayout(id);
    try { localStorage.setItem('eg-layout', id); } catch { /* ignore */ }
  };

  return (
    <section className="eg-sec" id="moments">
      <div className="eg-shead">
        <div>
          <span className="eg-kick">Our Journey</span><h2>Moments</h2>
          <Brush />
          <p className="eg-sub">Tap any photo to view it full size.</p>
        </div>
        <div className="eg-tools">
          <div className="eg-seg2" role="group" aria-label="Gallery layout">
            {LAYOUTS.map((l) => (
              <button key={l.id} type="button" aria-pressed={layout === l.id} onClick={() => pick(l.id)}>
                {l.icon}<span>{l.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={layout === 'grid' ? 'eg-grid' : 'eg-mas'}>
        {visible.map((p, i) => (
          <Tile key={p.src} photo={p} index={i} delay={(i % STEP) % 8 * 60} onOpen={onOpen} onFail={onFail} />
        ))}
      </div>

      <div className="eg-more">
        <div className="eg-prog" aria-hidden="true"><i style={{ width: `${(Math.min(shown, total) / total) * 100}%` }} /></div>
        {done
          ? <small>You've reached the end of the gallery</small>
          : <button className="eg-btn" type="button" onClick={() => setShown((s) => s + STEP)}>Load more photos</button>}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* STORIES                                                             */
/* ------------------------------------------------------------------ */
function Stories() {
  const [vi, setVi] = useState(0);
  const autoplay = useRef(false);
  const vRef = useRef(null);

  useEffect(() => {
    if (autoplay.current) vRef.current?.play().catch(() => {});
  }, [vi]);

  const play = (i) => {
    autoplay.current = true;
    if (i === vi) vRef.current?.play().catch(() => {});
    else setVi(i);
  };

  return (
    <section className="eg-sec" id="stories">
      <span className="eg-kick">Watch</span><h2>Stories</h2>
      <Brush />
      <div className="eg-st">
        <div className="eg-vid">
          <video ref={vRef} src={STORIES[vi].src} controls playsInline preload="metadata" onEnded={() => { if (vi < STORIES.length - 1) play(vi + 1); }} />
        </div>
        <div className="eg-pl">
          <div className="eg-ph">Playlist <span>{STORIES.length} Videos</span></div>
          <div>
            {STORIES.map((v, i) => (
              <button key={v.src} type="button" className={`eg-pi${i === vi ? ' on' : ''}`} onClick={() => play(i)}>
                <i /><span><b>{v.title}</b><small>EHD Foundation</small></span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export default function Gallery() {
  usePageTitle('Gallery');
  const [failed, setFailed] = useState(() => new Set());
  const [open, setOpen] = useState(null);

  // photos that fail to load are dropped from both the grid and the viewer
  const photos = GALLERY_PHOTOS.filter((p) => !failed.has(p.src));
  const n = photos.length;

  const onFail = useCallback((src) => setFailed((s) => (s.has(src) ? s : new Set(s).add(src))), []);
  const onClose = useCallback(() => setOpen(null), []);
  const onStep = useCallback((d) => setOpen((i) => (i === null ? i : (i + d + n) % n)), [n]);

  return (
    <div className="eg" id="eg">
      <GalleryHero />
      <Moments photos={photos} onOpen={setOpen} onFail={onFail} />
      <Stories />
      {open !== null && photos[open] && (
        <Lightbox photos={photos} index={open} onClose={onClose} onStep={onStep} onJump={setOpen} />
      )}
    </div>
  );
}

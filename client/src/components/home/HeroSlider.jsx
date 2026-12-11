import { Fragment, useEffect, useRef, useState } from 'react';
import { IMG } from '../../data/site.js';

const SLIDES = [
  {
    img: IMG.community,
    alt: 'EHD Foundation community',
    eye: 'EHD Foundation',
    title: 'Empowering communities for a better tomorrow',
    text: 'Education, healthcare and clean water for poor and deserving communities across Pakistan.',
  },
  {
    img: IMG.students,
    alt: 'Students gathered in front of a building',
    eye: 'Since 2002',
    title: 'Education, Health and Development Foundation',
    text: 'A non-profit trust committed to service to humanity, with 41 operational units serving over 95,000 people.',
  },
  {
    img: IMG.team,
    alt: 'EHD Foundation team and community',
    eye: 'Join Our Mission',
    title: 'Together we create hope and opportunity',
    text: 'Every life touched and every smile ignited fuels our commitment to dignity and opportunity for all.',
  },
];

const DUR = 7000;
const N = SLIDES.length;

export default function HeroSlider() {
  const [cur, setCur] = useState(0);
  const [tick, setTick] = useState(0); // remounts the progress bars so their animation restarts
  const [paused, setPaused] = useState(false);
  const heroRef = useRef(null);
  const s = useRef({ cur: 0, timer: null, left: DUR, st: 0, vis: false, x0: null, red: false }).current;
  const goRef = useRef(null);

  const sched = (ms) => {
    clearTimeout(s.timer);
    if (s.red) return;
    s.st = Date.now();
    s.left = ms;
    s.timer = setTimeout(() => goRef.current(s.cur + 1), ms);
  };

  const go = (n) => {
    s.cur = (n + N) % N;
    setCur(s.cur);
    setTick((t) => t + 1);
    setPaused(false);
    sched(DUR);
  };
  goRef.current = go;

  const pause = () => {
    setPaused(true);
    clearTimeout(s.timer);
    s.left -= Date.now() - s.st;
  };
  const resume = () => {
    setPaused(false);
    sched(Math.max(s.left, 800));
  };

  useEffect(() => {
    s.red = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    goRef.current(0);

    const onKey = (e) => {
      if (!s.vis) return;
      if (e.key === 'ArrowRight') goRef.current(s.cur + 1);
      if (e.key === 'ArrowLeft') goRef.current(s.cur - 1);
    };
    document.addEventListener('keydown', onKey);

    let io;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver((e) => { s.vis = e[0].isIntersecting; });
      io.observe(heroRef.current);
    }
    return () => {
      clearTimeout(s.timer);
      document.removeEventListener('keydown', onKey);
      io && io.disconnect();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const onTouchStart = (e) => { s.x0 = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (s.x0 === null) return;
    const d = e.changedTouches[0].clientX - s.x0;
    if (Math.abs(d) > 50) go(s.cur + (d < 0 ? 1 : -1));
    s.x0 = null;
  };

  return (
    <section
      ref={heroRef}
      className={`eh-hero${paused ? ' paused' : ''}`}
      id="eh-hero"
      aria-roledescription="carousel"
      aria-label="EHD Foundation highlights"
      style={{ '--dur': `${DUR}ms` }}
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocus={pause}
      onBlur={resume}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="eh-stage">
        {SLIDES.map((sl, i) => (
          <div
            key={sl.title}
            className={`eh-slide${i === cur ? ' on' : ''}`}
            role="group"
            aria-label={`${i + 1} of ${N}`}
            aria-hidden={i !== cur}
          >
            <div className="eh-img" style={{ '--img': `url("${sl.img}")` }}>
              <img src={sl.img} alt={sl.alt} />
            </div>
            <div className="eh-txt">
              <span className="eh-eye">{sl.eye}</span>
              <h1 aria-label={sl.title}>
                {sl.title.split(/\s+/).map((w, k) => (
                  <Fragment key={k}>
                    {k > 0 && ' '}
                    <span aria-hidden="true" style={{ animationDelay: `${0.15 + k * 0.1}s` }}>{w}</span>
                  </Fragment>
                ))}
              </h1>
              <p>{sl.text}</p>
              <div className="eh-acts">
                <a className="eh-btn" href="#donate">Donate now</a>
                <a className="eh-btn eh-ghost" href="#impact">Our impact</a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="eh-chip"><b>✓</b><span>Registered Trust<small>Serving since 2002</small></span></div>

      <div className="eh-ctl">
        <div className="eh-ctl-in">
          <button className="eh-arr p" aria-label="Previous slide" onClick={() => go(s.cur - 1)}>
            <svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7" /></svg>
          </button>
          <div className="eh-seg" role="tablist">
            {SLIDES.map((_, i) => (
              <button key={i} className={i === cur ? 'on' : ''} aria-label={`Go to slide ${i + 1}`} onClick={() => go(i)}>
                <i key={tick} />
              </button>
            ))}
          </div>
          <button className="eh-arr n" aria-label="Next slide" onClick={() => go(s.cur + 1)}>
            <svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7" /></svg>
          </button>
          <div className="eh-cnt" aria-hidden="true">0{cur + 1} <small>/ 0{N}</small></div>
        </div>
      </div>

      <svg className="eh-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,50 C240,10 520,70 800,45 C1060,22 1250,12 1440,38 L1440,80 L0,80 Z" />
      </svg>
    </section>
  );
}

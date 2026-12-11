import { memo, useLayoutEffect, useRef } from 'react';

// Reveal-on-scroll + count-up, ported from the original template script.
// The component never re-renders (memo, no props), so the direct DOM
// updates below are never overwritten by React.
function Impact() {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const sec = ref.current;
    const red = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    const items = [...sec.querySelectorAll('.eh-card,.eh-kick,h2,.eh-sub')];
    if (!('IntersectionObserver' in window)) return undefined;

    items.forEach((el, i) => {
      el.classList.add('eh-rv');
      el.style.transitionDelay = `${(i % 4) * 100}ms`;
    });

    const timers = [];
    let raf;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        io.unobserve(el);
        el.classList.add('in');
        const b = el.querySelector('[data-n]');
        if (b) {
          const n = +b.dataset.n;
          const suf = b.dataset.suffix || '';
          if (red) {
            b.textContent = n.toLocaleString('en-US') + suf;
          } else {
            raf = requestAnimationFrame((t0) => {
              const step = (t) => {
                const p = Math.min((t - t0) / 1800, 1);
                const k = 1 - Math.pow(1 - p, 3);
                b.textContent = Math.round(n * k).toLocaleString('en-US') + suf;
                if (p < 1) raf = requestAnimationFrame(step);
              };
              step(t0);
            });
          }
        }
        timers.push(setTimeout(() => {
          el.classList.remove('eh-rv', 'in');
          el.style.transitionDelay = '';
        }, 1500));
      });
    }, { threshold: 0.2 });

    items.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
      cancelAnimationFrame(raf);
      items.forEach((el) => { el.classList.remove('eh-rv', 'in'); el.style.transitionDelay = ''; });
    };
  }, []);

  return (
    <section className="eh-imp" id="impact" ref={ref}>
      <span className="eh-bl a" /><span className="eh-bl b" />
      <div className="eh-wrap">
        <span className="eh-kick">What We Have Achieved</span>
        <h2>Our Impact</h2>
        <svg className="eh-brush" viewBox="0 0 120 14" aria-hidden="true">
          <path d="M3 9 C30 3,70 4,117 6 C80 8,40 11,10 12" fill="none" stroke="#AB4987" strokeWidth="5" strokeLinecap="round" />
        </svg>
        <p className="eh-sub">Education, health and development: the difference your support makes on the ground.</p>
        <div className="eh-grid">
          <div className="eh-card">
            <div className="eh-ico"><svg viewBox="0 0 24 24"><path d="M2 9l10-5 10 5-10 5L2 9Z" /><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5" /><path d="M22 9v5" /></svg></div>
            <b className="eh-num" data-n="5000" data-suffix="+">5,000+</b><span className="eh-lb">Students</span>
            <h3>Education</h3>
            <p>Free education and model schools for poor and underprivileged children, since 2002.</p>
            <ul className="eh-fl"><li>33 schools established</li><li>Books, uniform and stationery free of cost</li></ul>
          </div>
          <div className="eh-card">
            <div className="eh-ico"><svg viewBox="0 0 24 24"><path d="M6 3v6a4 4 0 0 0 8 0V3" /><path d="M5 3h2M13 3h2" /><path d="M10 13v3a5 5 0 0 0 10 0v-3" /><circle cx="20" cy="11" r="2" /></svg></div>
            <b className="eh-num" data-n="480000">480,000</b><span className="eh-lb">Beneficiaries</span>
            <h3>Health</h3>
            <p>Primary health care for the poor and needy through free medical camps.</p>
            <ul className="eh-fl"><li>1,200+ medical camps in slums, AJK, Sindh and Balochistan</li><li>Free medicines for patients</li></ul>
          </div>
          <div className="eh-card">
            <div className="eh-ico"><svg viewBox="0 0 24 24"><path d="M4 20V11M10 20V5M16 20v-7M22 20H2" /><path d="M13 3.5 16 2l1.5 3" /></svg></div>
            <b className="eh-num" data-n="5" data-suffix=" Million+">5 Million+</b><span className="eh-lb">Impact</span>
            <h3>Development</h3>
            <p>Clean water, food and shelter for communities in need.</p>
            <ul className="eh-fl"><li>565+ hand pumps for clean drinking water</li><li>700 food packages annually (700 families)</li><li>Homes &amp; shelters for 2,000+ families</li></ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(Impact);

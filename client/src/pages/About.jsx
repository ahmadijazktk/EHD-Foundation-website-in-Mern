import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { IMG } from '../data/site.js';
import { ABOUT_PHOTOS as PHOTOS, ABOUT_PARTNERS as PARTNERS } from '../data/pages.js';
import { usePageTitle } from '../hooks/usePageTitle.js';

const ACCORDION = [
  ['Our Presence', 'With 41 operational units across the Capital Territory, delivering essential support that restores dignity and creates opportunities for a better future.'],
  ['Founded on Compassion', 'Established on September 11, 2002, the Education, Health, and Development Foundation was built on empathy, commitment, and a vision to uplift poor and deserving communities.'],
  ['Nationwide Outreach', 'Our services extend from Islamabad to Punjab, Sindh, Balochistan, Gilgit, Kashmir, and Khyber Pakhtunkhwa, ensuring inclusive development across Pakistan.'],
  ['Our Ongoing Mission', 'We continue to provide education, healthcare, and clean water, fighting deprivation and empowering individuals to become positive contributors to society.'],
];

const Brush = () => <svg className="ab-brush" aria-hidden="true"><use href="#ab-b" /></svg>;

// One panel open at a time (same as <details name="ehd-acc"> in the template).
// Kept in its own component so opening a panel never re-renders the rest of the page.
function HopeAccordion() {
  const [open, setOpen] = useState(0);
  return ACCORDION.map(([title, text], i) => (
    <details className="ab-item" key={title} open={open === i}>
      <summary onClick={(e) => { e.preventDefault(); setOpen(open === i ? -1 : i); }}>{title}</summary>
      <p>{text}</p>
    </details>
  ));
}

// Reveal-on-scroll + count-up, ported from the template script.
function useAboutReveal(ref) {
  useLayoutEffect(() => {
    const r = ref.current;
    const red = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    if (!('IntersectionObserver' in window)) return undefined;
    const frames = new Set();
    const timers = [];

    const count = (el) => {
      if (red) return;
      const n = +el.dataset.n, f = +(el.dataset.from || 0), suf = el.dataset.suffix || '', d = 1800;
      let t0 = null;
      const st = (t) => {
        if (!t0) t0 = t;
        const p = Math.min((t - t0) / d, 1), e = 1 - Math.pow(1 - p, 3), v = Math.round(f + (n - f) * e);
        el.textContent = (n > 9999 ? v.toLocaleString('en-US') : v) + (p === 1 ? suf : '');
        if (p < 1) { const id = requestAnimationFrame(st); frames.add(id); }
      };
      frames.add(requestAnimationFrame(st));
    };

    const items = [...r.querySelectorAll('.ab-collage,.ab-story-img,.ab-portrait,.ab-hope-img,.ab-chair>div:last-child,.ab-stat,.ab-logo')];
    items.forEach((el, i) => { el.classList.add('ab-rv'); el.style.transitionDelay = `${(i % 5) * 90}ms`; });

    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        io.unobserve(el);
        el.classList.add('in');
        const b = el.querySelector('b[data-n]');
        if (b) count(b);
        timers.push(setTimeout(() => { el.classList.remove('ab-rv', 'in'); el.style.transitionDelay = ''; }, 1500));
      });
    }, { threshold: 0.15 });
    items.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
      frames.forEach(cancelAnimationFrame);
      items.forEach((el) => { el.classList.remove('ab-rv', 'in'); el.style.transitionDelay = ''; });
    };
  }, [ref]);
}

export default function About() {
  usePageTitle('About Us');
  const ref = useRef(null);
  useAboutReveal(ref);

  return (
    <div className="ab ab-js" ref={ref}>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <symbol id="ab-b" viewBox="0 0 120 14">
          <path d="M3 9 C30 3,70 4,117 6 C80 8,40 11,10 12" fill="none" stroke="#AB4987" strokeWidth="5" strokeLinecap="round" />
        </symbol>
      </svg>

      {/* HERO */}
      <section className="ab-hero" aria-label="About Us">
        <div className="ab-hero-in">
          <div className="ab-hero-text">
            <span className="ab-eyebrow">EHD Foundation</span>
            <h1>About Us</h1>
            <svg className="ab-hbrush" viewBox="0 0 130 16" aria-hidden="true"><path d="M6 10 C40 3 85 4 124 7" /></svg>
            <p>Serving poor and deserving communities across Pakistan with education, healthcare and clean water since 2002.</p>
            <nav className="ab-crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>›</span><b>About Us</b></nav>
          </div>
        </div>
        <svg className="ab-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,50 C240,10 520,70 800,45 C1060,22 1250,12 1440,38 L1440,80 L0,80 Z" />
        </svg>
      </section>

      {/* WHO WE ARE */}
      <section className="ab-sec" style={{ paddingTop: 'clamp(20px,3vw,40px)' }}>
        <div className="ab-wrap">
          <div className="ab-two">
            <div>
              <span className="ab-kicker">About EHD Foundation</span>
              <h2>Who We Are?</h2>
              <Brush />
              <p>EHD Foundation is an independent, non-profit, non-political and non-government welfare organization. It is an NGO (Non-Government Organization) committed to improving the quality of life of the underprivileged. The Foundation is a Trust registered under the Trust Acts 1882 by the Joint Sub-Registrar, Islamabad, Pakistan since September 2002.</p>
              <p>Our mission is to establish an exemplary society through service to humanity. The specific objective of EHD Foundation is to provide basic facilities such as Education, Health and Development projects to the poor and deserving so that they may be able to make a positive contribution to society.</p>
            </div>
            <div className="ab-collage ab-rev">
              <span className="ab-blob ab-b1" /><span className="ab-blob ab-b2" /><span className="ab-blob ab-b3" />
              <img className="ab-c1" loading="lazy" src={PHOTOS.c1} alt="EHD free medical camp" />
              <img className="ab-c2" loading="lazy" src={PHOTOS.c2} alt="EHD hand pump providing clean drinking water" />
              <img className="ab-c3" loading="lazy" src={PHOTOS.c3} alt="EHD school children in uniform" />
              <div className="ab-chip"><b>✓</b><span>Registered Trust<small>Since September 2002</small></span></div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="ab-sec ab-tint">
        <div className="ab-wrap ab-two">
          <div className="ab-story-img ab-story-pair">
            <span className="ab-blob ab-sb1" /><span className="ab-blob ab-sb2" /><span className="ab-blob ab-sb3" />
            <figure className="ab-sp ab-sp-then">
              <img loading="lazy" src={PHOTOS.storyFirst} alt="EHD Foundation's very first school, held in the open air" />
              <figcaption>Where it began<b>Our very first school</b></figcaption>
            </figure>
            <figure className="ab-sp ab-sp-now">
              <img loading="lazy" src={PHOTOS.storyNow} alt="Students studying in a present-day EHD classroom" />
              <figcaption>Today<b>Our classrooms now</b></figcaption>
            </figure>
          </div>
          <div>
            <span className="ab-kicker">Our Story</span>
            <h2>A Beacon of Compassion</h2>
            <Brush />
            <p>In the heart of our nation, amidst the shadows of neglect, we witnessed a landscape of disparity. With just one doctor for every 1:1000 people and a dismal student-to-teacher ratio of 1:40, hope seemed distant. But it was within the forgotten alleys of the slums, where basic necessities were mere dreams, that our resolve took root.</p>
            <p>On September 11, 2002, fueled by empathy and determination, we founded the Education, Health, and Development Foundation. From Islamabad to the far reaches of Punjab, Sindh, Balochistan, Gilgit, Kashmir, and Khyber Pakhtunkhwa, our mission blossomed. We refused to let the darkness of deprivation extinguish the light of hope.</p>
            <p>Today, amidst the 41 units scattered across the Capital Territory, where 95,000 souls yearn for a better tomorrow, our presence stands as a beacon of compassion. Each life touched, each smile ignited, fuels our unwavering commitment to a future where dignity and opportunity flourish for all.</p>
            <div className="ab-quote">Dignity and opportunity for all.</div>
          </div>
        </div>
      </section>

      {/* CHAIRMAN */}
      <section className="ab-chair-sec">
        <div className="ab-wrap">
          <div className="ab-chair">
            <span className="ab-qmark">“</span>
            <div className="ab-portrait"><img loading="lazy" src={IMG.chairman} alt="Raja Muhammad Fazil Khan" /></div>
            <div>
              <span className="ab-kicker">Leadership &amp; Vision</span>
              <h2>Message from Our Chairman</h2>
              <div className="ab-who"><span className="ab-name">Raja Muhammad Fazil Khan</span><span className="ab-role">Chairman, EHD Foundation</span></div>
              <blockquote>“Serving humanity is at the heart of everything we do. At EHD Foundation, we believe that every individual deserves access to education, healthcare, clean water, and the opportunity to live with dignity. Through our collective efforts and the support of our community, we strive to bring hope, create opportunities, and build a brighter future for those who need it most.”</blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* BUILDING HOPE */}
      <section className="ab-sec ab-tint">
        <div className="ab-wrap ab-two ab-hope-two">
          <div>
            <span className="ab-kicker">Our Impact</span>
            <h2>Building Hope, Empowering Communities</h2>
            <Brush />
            <HopeAccordion />
          </div>
          <div className="ab-hope-img">
            <span className="ab-blob ab-sb1" /><span className="ab-blob ab-sb2" /><span className="ab-blob ab-sb3" />
            <img loading="lazy" src={PHOTOS.hope} alt="EHD uniform and Eid gifts distribution ceremony" />
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="ab-sec">
        <div className="ab-wrap ab-center">
          <span className="ab-kicker">Trusted Partners</span>
          <h2>Partners Who Stand With Us</h2>
          <Brush />
          <div className="ab-logos">
            {PARTNERS.map((p) => (
              <div className="ab-logo" key={p.src}><img loading="lazy" src={p.src} alt={p.alt} /></div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

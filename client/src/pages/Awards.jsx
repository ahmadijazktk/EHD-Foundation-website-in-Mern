import { Link } from 'react-router-dom';
import { AWARDS } from '../data/pages.js';
import { IMG } from '../data/site.js';
import { usePageTitle } from '../hooks/usePageTitle.js';

const Brush = () => (
  <svg className="ab-brush" viewBox="0 0 120 14" aria-hidden="true">
    <path d="M3 9 C30 3,70 4,117 6 C80 8,40 11,10 12" fill="none" stroke="#AB4987" strokeWidth="5" strokeLinecap="round" />
  </svg>
);

const Trophy = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z" />
    <path d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3" />
  </svg>
);

export default function Awards() {
  usePageTitle('Awards');
  return (
    <div className="ab">
      <section className="ab-hero" aria-label="Awards" style={{ '--hero-img': `url("${IMG.awards}")`, '--hero-pos': 'center 45%' }}>
        <div className="ab-hero-in">
          <div className="ab-hero-text">
            <span className="ab-eyebrow">EHD Foundation</span>
            <h1>Awards</h1>
            <svg className="ab-hbrush" viewBox="0 0 130 16" aria-hidden="true"><path d="M6 10 C40 3 85 4 124 7" /></svg>
            <p>Recognition of our volunteers&rsquo; humanitarian service to communities in times of need.</p>
            <nav className="ab-crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>›</span><b>Awards</b></nav>
          </div>
        </div>
        <svg className="ab-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,50 C240,10 520,70 800,45 C1060,22 1250,12 1440,38 L1440,80 L0,80 Z" />
        </svg>
      </section>

      <section className="ab-sec">
        <div className="ab-wrap aw-list">
          {AWARDS.map((a, i) => (
            <article className={`aw-item${i % 2 ? ' aw-flip' : ''}`} key={a.title}>
              <figure className="aw-media">
                <span className="aw-badge"><Trophy /></span>
                <img loading={i ? 'lazy' : undefined} src={a.img} alt={a.alt} />
              </figure>
              <div>
                <span className="ab-kicker">{a.kicker}</span>
                <h2>{a.title}</h2>
                <Brush />
                {/* static, trusted copy from src/data/pages.js (contains <b> only) */}
                {a.paras.map((p) => <p key={p} dangerouslySetInnerHTML={{ __html: p }} />)}
                <div className="ab-quote">{a.quote}</div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

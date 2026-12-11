import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle.js';
import { TEAM, TEAM_HERO } from '../data/pages.js';


export default function Team() {
  usePageTitle('Our Team');
  return (
    <div className="ehd-team" style={{ '--hero-img': `url("${TEAM_HERO}")` }}>
      <section className="ehd-hero" aria-label="Our Team">
        <div className="ehd-hero-in">
          <div className="ehd-hero-text">
            <span className="ehd-eyebrow">EHD Foundation</span>
            <h1>Our Team</h1>
            <svg className="ehd-brush-h" viewBox="0 0 130 16" aria-hidden="true"><path d="M6 10 C40 3 85 4 124 7" /></svg>
            <p>The people behind Education, Health and Development Foundation, serving communities with dedication and integrity.</p>
            <nav className="ehd-crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>›</span><b>Our Team</b></nav>
          </div>
        </div>
        <svg className="ehd-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,50 C240,10 520,70 800,45 C1060,22 1250,12 1440,38 L1440,80 L0,80 Z" />
        </svg>
      </section>

      <section className="ehd-section">
        <div className="ehd-title">
          <span className="ehd-kicker">Leadership</span>
          <h2>Meet Our Team</h2>
          <svg className="ehd-brush" viewBox="0 0 120 14" aria-hidden="true">
            <path d="M3 9 C30 3,70 4,117 6 C80 8,40 11,10 12" fill="none" stroke="#9b3f7f" strokeWidth="5" strokeLinecap="round" />
          </svg>
          <p className="ehd-sub">Leaders and volunteers working together to bring education, health and clean water to those who need it most.</p>
        </div>
        <div className="ehd-grid">
          {TEAM.map((m, i) => (
            <article className="ehd-card" style={{ '--i': i }} key={m.name}>
              <span className="ehd-ph"><img loading="lazy" src={m.img} alt={m.name} /></span>
              <span className="ehd-num">{String(i + 1).padStart(2, '0')}</span>
              <div className="ehd-info"><span className="ehd-bar" /><h3>{m.name}</h3><p>{m.role}</p></div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

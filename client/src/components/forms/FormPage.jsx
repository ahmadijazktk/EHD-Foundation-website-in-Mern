import { Link } from 'react-router-dom';
import Icon from '../Icon.jsx';
import { contact } from '../../data/site.js';

// Shared layout for the Get Involved forms: photo hero (same look as About),
// then a two-column body with an info aside and the form card.
export default function FormPage({ eyebrow, title, intro, heroImage, heroPos, crumb, aside, before, children }) {
  return (
    <div className="fp">
      <section className="fp-hero" style={{ '--hero-img': `url("${heroImage}")`, '--hero-pos': heroPos }} aria-label={title}>
        <div className="fp-hero-in">
          <div className="fp-hero-text">
            <span className="fp-eyebrow">{eyebrow}</span>
            <h1>{title}</h1>
            <svg className="fp-hbrush" viewBox="0 0 130 16" aria-hidden="true"><path d="M6 10 C40 3 85 4 124 7" /></svg>
            <p>{intro}</p>
            <nav className="fp-crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link><span aria-hidden="true">›</span>
              <Link to="/get-involved">Get Involved</Link><span aria-hidden="true">›</span>
              <b aria-current="page">{crumb}</b>
            </nav>
          </div>
        </div>
        <svg className="fp-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,50 C240,10 520,70 800,45 C1060,22 1250,12 1440,38 L1440,80 L0,80 Z" />
        </svg>
      </section>

      {before}

      <section className="fp-body" id="form">
        <div className="fp-wrap fp-layout">
          <div className="fp-main">{children}</div>
          <aside className="fp-aside">{aside}</aside>
        </div>
      </section>
    </div>
  );
}

export function AsideIntro({ kicker, title, children }) {
  return (
    <>
      <span className="fp-kicker">{kicker}</span>
      <h2 className="fp-aside-h">{title}</h2>
      <svg className="fp-brush" viewBox="0 0 120 14" aria-hidden="true">
        <path d="M3 9 C30 3,70 4,117 6 C80 8,40 11,10 12" fill="none" stroke="#AB4987" strokeWidth="5" strokeLinecap="round" />
      </svg>
      <p className="fp-aside-p">{children}</p>
    </>
  );
}

export function Points({ items }) {
  return (
    <ul className="fp-points">
      {items.map(({ icon, title, text }) => (
        <li key={title}>
          <span className="fp-pico"><Icon name={icon} size={22} /></span>
          <span><b>{title}</b><span>{text}</span></span>
        </li>
      ))}
    </ul>
  );
}

export function HelpCard() {
  const main = contact.phones[0];
  return (
    <div className="fp-help">
      <span className="fp-help-ico"><Icon name="phone" size={20} /></span>
      <div>
        <small>Have a question?</small>
        <a href={`tel:${main.tel}`}>{main.label}</a>
        <a href={`mailto:${contact.email}`} className="fp-help-mail">{contact.email}</a>
      </div>
    </div>
  );
}

export function FormCard({ icon, title, sub, children }) {
  return (
    <div className="fp-card">
      <div className="fp-card-hd">
        <span className="fp-card-ico"><Icon name={icon} size={26} /></span>
        <div>
          <h2>{title}</h2>
          <p>{sub}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

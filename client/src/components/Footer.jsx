import { Link } from 'react-router-dom';
import { LOGO, bank, contact, footerGallery, socials } from '../data/site.js';
import Icon from './Icon.jsx';
import CopyButton from './CopyButton.jsx';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="sf">
      <svg className="sf-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="sfWave" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#1d0d18" />
            <stop offset=".6" stopColor="#2a1222" />
            <stop offset="1" stopColor="#451e37" />
          </linearGradient>
        </defs>
        <path d="M0,40 C260,22 540,52 820,42 C1080,32 1260,22 1440,34 L1440,80 L0,80 Z" fill="url(#sfWave)" />
      </svg>

      <div className="sf-body">
        <div className="sf-grid">
          <div className="sf-col sf-brand">
            <Link to="/" className="sf-logo" aria-label="EHD Foundation home"><img src={LOGO} alt="EHD Foundation" /></Link>
            <p>Providing education, healthcare, and clean water to underserved communities, helping them build healthier and brighter futures.</p>
            <Link to="/get-involved/donation" className="sf-donate">Donate now</Link>
            <ul className="sf-social">
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.href} aria-label={s.name} target="_blank" rel="noopener noreferrer"><Icon name={s.icon} size={16} /></a>
                </li>
              ))}
            </ul>
          </div>

          <div className="sf-col">
            <h2 className="sf-h">Contact Us</h2>
            <ul className="sf-list">
              {contact.phones.map((p) => (
                <li key={p.tel}>
                  <Icon name="phone" />
                  <span>
                    <a href={`tel:${p.tel}`}>{p.label}</a>
                    {p.whatsapp && (
                      <a className="sf-wa" href={`https://wa.me/${p.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${p.label}`}>
                        <Icon name="whatsapp" size={13} />
                      </a>
                    )}
                  </span>
                </li>
              ))}
              <li><Icon name="mail" /><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><Icon name="pin" /><a href={contact.mapUrl} target="_blank" rel="noopener noreferrer" aria-label={`${contact.address} (opens Google Maps)`}>{contact.address}</a></li>
            </ul>
          </div>

          <div className="sf-col">
            <h2 className="sf-h">Bank Account</h2>
            <ul className="sf-list sf-bank">
              <li><Icon name="bank" /><span>{bank.name}</span></li>
              <li><Icon name="user" /><span><small>Account title</small>{bank.title}</span></li>
              <li><Icon name="card" /><span><small>Account no.</small><span className="sf-val">{bank.account}<CopyButton className="sf-copy" value={bank.account} label="account number" /></span></span></li>
              <li><Icon name="hash" /><span><small>IBAN</small><span className="sf-val">{bank.iban}<CopyButton className="sf-copy" value={bank.iban} label="IBAN" /></span></span></li>
              <li><Icon name="swap" /><span><small>Branch code</small>{bank.branch}</span></li>
              <li><Icon name="mail" /><a href={`mailto:${bank.email}`}>{bank.email}</a></li>
            </ul>
          </div>

          <div className="sf-col">
            <h2 className="sf-h">Gallery</h2>
            <ul className="sf-gal">
              {footerGallery.map((src) => (
                <li key={src}><Link to="/gallery" aria-label="Open gallery"><img src={src} alt="" loading="lazy" /></Link></li>
              ))}
            </ul>
            <Link to="/gallery" className="sf-more">View full gallery <Icon name="arrow" size={14} /></Link>
          </div>
        </div>

        <div className="sf-bottom">© {year} <b>EHD Foundation</b>. All rights reserved.</div>
      </div>
    </footer>
  );
}

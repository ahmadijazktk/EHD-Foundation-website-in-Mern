import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { LOGO, getInvolvedLinks } from '../data/site.js';
import { projects } from '../data/projects.js';
import Icon from './Icon.jsx';

const NAV = [
  { label: 'Home', to: '/', end: true },
  { label: 'About Us', to: '/about' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Projects', to: '/projects', children: projects.map((p) => ({ label: p.title, to: `/projects/${p.slug}` })) },
  { label: 'Our Team', to: '/team' },
  { label: 'Awards', to: '/awards' },
  { label: 'Get Involved', to: '/get-involved', children: getInvolvedLinks },
];

const Squiggle = () => (
  <svg className="sh-squig" viewBox="0 0 80 14" aria-hidden="true">
    <path d="M3 5 C22 2 44 2 74 6 C56 6 38 7 26 11" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export default function Header() {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => { setOpen(false); setSub(null); }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`sh${scrolled ? ' scrolled' : ''}${open ? ' open' : ''}`}>
      <div className="sh-in">
        <Link to="/" className="sh-logo" aria-label="EHD Foundation home">
          <img src={LOGO} alt="EHD – Education Health and Development Foundation" />
        </Link>

        <nav className="sh-nav" id="site-nav" aria-label="Main">
          <ul className="sh-list">
            {NAV.map((item) => (
              <li key={item.to} className={item.children ? 'has-sub' : undefined}>
                <div className="sh-row">
                  <NavLink to={item.to} end={item.end} className="sh-link">
                    {item.label}
                    {item.children && <span className="sh-caret" aria-hidden="true" />}
                    <Squiggle />
                  </NavLink>
                  {item.children && (
                    <button
                      type="button"
                      className="sh-subtoggle"
                      aria-expanded={sub === item.to}
                      aria-label={`${item.label} submenu`}
                      onClick={() => setSub(sub === item.to ? null : item.to)}
                    >
                      <Icon name="chevron" size={18} />
                    </button>
                  )}
                </div>
                {item.children && (
                  <div className={`sh-drop${sub === item.to ? ' show' : ''}`}>
                    <ul>
                      {item.children.map((c) => (
                        <li key={c.to}><NavLink to={c.to}>{c.label}</NavLink></li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
          <Link to="/get-involved/donation" className="sh-donate sh-donate-m">Donate now</Link>
        </nav>

        <div className="sh-end">
          <Link to="/get-involved/donation" className="sh-donate">Donate now</Link>
          <button
            type="button"
            className="sh-burger"
            aria-controls="site-nav"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? 'close' : 'menu'} size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}

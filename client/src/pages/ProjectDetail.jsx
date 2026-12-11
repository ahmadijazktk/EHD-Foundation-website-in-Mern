import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import Lightbox from '../components/Lightbox.jsx';
import NotFound from './NotFound.jsx';
import { getProject, featuredProjects } from '../data/projects.js';
import { usePageTitle } from '../hooks/usePageTitle.js';

const STAT_ICONS = ['users', 'target', 'star'];

const Brush = ({ className }) => (
  <svg className={className} viewBox="0 0 130 30" aria-hidden="true">
    <g fill="none" stroke="#AB4987" strokeLinecap="round">
      <path d="M8 21 C42 13 82 10 122 9" strokeWidth="7" opacity=".92" />
      <path d="M12 25 C46 18 86 15 116 14" strokeWidth="3.5" opacity=".7" />
      <path d="M6 17 C40 11 78 7 108 6" strokeWidth="2" opacity=".55" />
      <path d="M64 11 C88 9 108 8 127 7" strokeWidth="1.4" opacity=".6" />
      <path d="M20 23 C50 17 70 16 96 15" strokeWidth="1" stroke="#fff" opacity=".5" />
    </g>
  </svg>
);

// Moments grid.
// 6+ photos: 3 interlocking columns (listed column by column, 2 per column), like the WordPress pages.
// 1–5 photos: a bento layout made for that count, so the grid is always full with no gaps;
// the first photo becomes the large feature tile.
function Moments({ photos, title }) {
  const [open, setOpen] = useState(null);
  const n = photos.length;

  const tile = (p, i, shape = '') => (
    <button
      key={p.src}
      type="button"
      className={`pd2-ph ${shape}`}
      onClick={() => setOpen(i)}
      aria-label={`Open ${title} photo ${i + 1}`}
    >
      <img src={p.thumb} alt={`${title} – moment ${i + 1}`} loading="lazy" decoding="async" style={p.pos ? { objectPosition: p.pos } : undefined} />
      <span className="pd2-zm" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6" /><path d="m20 20-4-4M11 8v6M8 11h6" /></svg></span>
    </button>
  );

  let grid;
  if (n >= 6) {
    const cols = [];
    for (let i = 0; i < n; i += 2) cols.push([i, i + 1].filter((k) => k < n));
    grid = (
      <div className="pd2-cols">
        {cols.map((col, c) => (
          <div className="pd2-col" key={c}>
            {col.map((i, k) => tile(photos[i], i, (c + k) % 2 === 0 ? 'tall' : 'short'))}
          </div>
        ))}
      </div>
    );
  } else {
    grid = <div className={`pd2-bento n-${n}`}>{photos.map((p, i) => tile(p, i))}</div>;
  }

  return (
    <section className="pd2-mom" aria-labelledby="moments-title">
      <div className="pg-w">
        <h2 id="moments-title" className="pd2-h2">Moments</h2>
        <Brush className="pd2-brush" />
        {grid}
      </div>
      {open !== null && (
        <Lightbox
          photos={photos}
          index={open}
          onClose={() => setOpen(null)}
          onStep={(d) => setOpen((i) => (i + d + n) % n)}
          onJump={setOpen}
        />
      )}
    </section>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  usePageTitle(project?.title);
  if (!project) return <NotFound />;

  const name = project.title.replace(/ Project$/, '');
  const idx = featuredProjects.indexOf(project); // -1 for "coming soon" projects
  const others = [1, 2, 3].map((k) => featuredProjects[(idx + k + featuredProjects.length) % featuredProjects.length]);
  const soon = project.comingSoon;

  return (
    <>
      <section className="pd2">
        <div className={`pg-w pd2-grid${soon ? ' is-soon' : ''}`}>
          <div className="pd2-text">
            <nav className="pd-crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link><span aria-hidden="true">/</span>
              <Link to="/projects">Projects</Link><span aria-hidden="true">/</span>
              <span aria-current="page">{name}</span>
            </nav>
            <h1>{name}</h1>
            <Brush className="pd2-brush" />
            {project.tagline && <p className="pd2-tagline">{project.tagline}</p>}
            {(project.description || []).map((para) => <p key={para}>{para}</p>)}
            {project.closing && <p className="pd2-closing">{project.closing}</p>}
            {soon && (
              <div className="pd2-soon">
                <span className="pd2-soon-ico"><Icon name="star" size={22} /></span>
                <div>
                  <b>Details coming soon</b>
                  <span>We are preparing the full story of this project. Please check back soon, or get in touch to learn more.</span>
                </div>
              </div>
            )}

            {project.stats && (
              <ul className="pd2-stats">
                {project.stats.map((s, i) => (
                  <li key={s.label}>
                    <i><Icon name={STAT_ICONS[i % STAT_ICONS.length]} size={18} /></i>
                    <span><small>{s.label}</small><b>{s.value}</b></span>
                  </li>
                ))}
              </ul>
            )}

            <div className="pd-acts">
              <Link to="/get-involved/donation" className="pg-btn">Support this project <Icon name="arrow" size={16} /></Link>
              <Link to="/get-involved/volunteer" className="pg-btn pg-btn-ghost">Volunteer with us</Link>
            </div>
          </div>

          {project.image && (
            <div className="pd2-media">
              <img src={project.image} alt={project.title} />
            </div>
          )}
        </div>
      </section>

      {project.moments && <Moments photos={project.moments} title={name} />}

      <section className="pg-sec pg-tint">
        <div className="pg-w">
          <div className="pg-hd"><span className="pg-k">Keep Exploring</span><h2>More Projects</h2></div>
          <ul className="pj-grid">
            {others.map((p) => (
              <li key={p.slug}>
                <Link to={`/projects/${p.slug}`} className="pj-card">
                  <span className="pj-img"><img src={p.image} alt="" loading="lazy" /></span>
                  <span className="pj-body">
                    <h3>{p.title}</h3>
                    <p>{p.short}</p>
                    <span className="pj-more">Learn more <Icon name="arrow" size={15} /></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

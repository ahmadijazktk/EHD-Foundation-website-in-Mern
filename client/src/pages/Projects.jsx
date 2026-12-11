import { Link } from 'react-router-dom';
import PageTitle from '../components/PageTitle.jsx';
import Icon from '../components/Icon.jsx';
import DonateCTA from '../components/home/DonateCTA.jsx';
import { featuredProjects as projects } from '../data/projects.js';
import { usePageTitle } from '../hooks/usePageTitle.js';

export default function Projects() {
  usePageTitle('Our Projects');
  return (
    <>
      <PageTitle eyebrow="What We Do" sub="Education, health and development projects for poor and deserving communities across Pakistan.">
        Our Projects
      </PageTitle>
      <section className="pg-sec">
        <div className="pg-w">
          <ul className="pj-grid">
            {projects.map((p, i) => (
              <li key={p.slug}>
                <Link to={`/projects/${p.slug}`} className="pj-card">
                  <span className="pj-img">
                    <img src={p.image} alt="" loading="lazy" />
                    <span className="pj-num">{String(i + 1).padStart(2, '0')}</span>
                  </span>
                  <span className="pj-body">
                    <h2>{p.title}</h2>
                    <p>{p.short}</p>
                    <span className="pj-more">Learn more <Icon name="arrow" size={15} /></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className="eh"><DonateCTA /></div>
    </>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { IMG } from '../../data/site.js';

const PANELS = [
  {
    key: 'education', img: IMG.education, alt: 'Education project', title: 'Education',
    text: 'To provide free education and model institutions to poor and underprivileged children, EHD Foundation established 33 schools, the first in 2002. Books, uniform, school bag, sweater, scarf, shoes, stationery and every required item are provided free of cost.',
    pills: [['5,000 students', 'Beneficiaries'], ['33 schools', 'Established Schools']],
  },
  {
    key: 'health', img: IMG.health, alt: 'Health project', title: 'Health',
    text: 'EHD Foundation is active in primary health care for the poor and needy, regularly organizing free medical camps in slum areas, AJK, Sindh and Balochistan. Patients are also given free medicines.',
    pills: [['20,000', 'Beneficiaries'], ['50', 'Medical Camps']],
  },
  {
    key: 'clean-water', img: IMG.water, alt: 'Clean Water project', title: 'Clean Water',
    text: 'EHD Foundation provides clean drinking water to communities without access to it, installing 510 hand pumps in the slums of Islamabad, AJK, KPK, Sindh, Balochistan and Punjab.',
    pills: [['200,000', 'Beneficiaries'], ['510', 'Hand Pumps']],
  },
];

export default function ProjectsAccordion() {
  const [active, setActive] = useState(0);
  const act = (i) => { if (window.innerWidth > 900) setActive(i); };

  return (
    <section className="ev ev-pr" id="projects">
      <div className="ev-w">
        <div className="ev-hd">
          <span className="ev-k">What We Do</span>
          <h2>Our Projects</h2>
          <p>Education, healthcare and clean water: three pillars of our work for the poor and deserving.</p>
        </div>
        <div className="ev-ac">
          {PANELS.map((p, i) => (
            <article
              key={p.key}
              className={`ev-pn${i === active ? ' on' : ''}`}
              tabIndex={0}
              onMouseEnter={() => act(i)}
              onClick={() => act(i)}
              onFocus={() => act(i)}
            >
              <img loading="lazy" src={p.img} alt={p.alt} />
              <span className="ev-nm">0{i + 1}</span>
              <span className="ev-cl">{p.title}</span>
              <div className="ev-bd">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <div className="ev-pills">
                  {p.pills.map(([b, s]) => <div key={s}><b>{b}</b><span>{s}</span></div>)}
                </div>
                <Link className="ev-ln" to={`/projects/${p.key}`}>Learn more &rarr;</Link>
              </div>
            </article>
          ))}
        </div>
        <div className="ev-pm"><Link className="ev-btn" to="/projects">Visit our projects &rarr;</Link></div>
      </div>
    </section>
  );
}

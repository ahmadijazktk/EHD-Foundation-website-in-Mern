import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { IMG } from '../../data/site.js';

export default function WhoWeAre() {
  const [pop, setPop] = useState({ on: false, src: '' });
  const offTimer = useRef(null);

  const show = (src) => { clearTimeout(offTimer.current); setPop({ on: true, src }); };
  const hide = () => setPop((p) => ({ ...p, on: false }));
  const zoom = (src) => ({
    onMouseEnter: () => show(src),
    onMouseLeave: hide,
    onTouchStart: () => show(src),
    onTouchEnd: () => { offTimer.current = setTimeout(hide, 1800); },
  });

  return (
    <section className="ev ev-who" id="who">
      <div className="ev-w">
        <div className="ev-wg">
          <div>
            <span className="ev-k">Who We Are</span>
            <h2>An independent trust, serving humanity since 2002</h2>
            <p>EHD Foundation is an independent, non-profit, non-political and non-government welfare organization, committed to improving the quality of life of the underprivileged. It is a Trust registered under the Trust Acts 1882, Islamabad, Pakistan.</p>
            <p>Our mission is to build an exemplary society through service to humanity, providing basic facilities such as education, health and development projects to the poor and deserving.</p>
            <div className="ev-quote">Dignity and opportunity for all.</div>
            <Link className="ev-btn" to="/about">Know more about us &rarr;</Link>
          </div>
          <div className="ev-vis">
            <span className="ev-ring" />
            <div className="ev-arch" {...zoom(IMG.students)}>
              <img loading="lazy" src={IMG.students} alt="Students of EHD Foundation" />
            </div>
            <div className="ev-sm" {...zoom(IMG.ration)}>
              <img loading="lazy" src={IMG.ration} alt="Ration pack distribution" />
            </div>
            <span className={`ev-pop${pop.on ? ' on' : ''}`} aria-hidden="true">
              {pop.src && <img src={pop.src} alt="" />}
            </span>
            <div className="ev-badge"><span>Since<b>2002</b></span></div>
            <div className="ev-card">
              <div className="ev-ch"><img loading="lazy" src={IMG.chairman} alt="Raja Muhammad Fazil Khan" /></div>
              <div><b>Raja Muhammad Fazil Khan</b><span>Chairman, EHD</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { HOME_PARTNERS_A as ROW_A, HOME_PARTNERS_B as ROW_B } from '../../data/pages.js';

export default function Partners() {
  // Logos that fail to load are dropped, as in the original template.
  const [failed, setFailed] = useState(() => new Set());
  const markFailed = (f) => setFailed((s) => (s.has(f) ? s : new Set(s).add(f)));

  const row = (files, rev) => {
    const ok = files.filter((f) => !failed.has(f));
    const four = [...ok, ...ok, ...ok, ...ok];
    return (
      <div className={`ev-tr${rev ? ' r' : ''}`}>
        {four.map((f, i) => (
          <div className="ev-lg" key={`${f}-${i}`}>
            <img loading="lazy" src={f} alt="Partner logo" onError={() => markFailed(f)} />
          </div>
        ))}
      </div>
    );
  };

  return (
    <section className="ev ev-pa" id="partners">
      <div className="ev-hd"><span className="ev-k">Trusted Partners</span><h2>Partners Who Stand With Us</h2></div>
      <div className="ev-mq" id="ev-mq">
        {row(ROW_A, false)}
        {row(ROW_B, true)}
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { IMG, bank } from '../../data/site.js';
import { copyText } from '../../utils/copy.js';

// Donation call to action. Uses the home-page styles, so it must sit
// inside an element with class "eh" (it is reused on other pages too).
export default function DonateCTA() {
  const [copied, setCopied] = useState(false);
  const t = useRef(null);
  useEffect(() => () => clearTimeout(t.current), []);

  const copy = () => {
    copyText(bank.account).finally(() => {
      setCopied(true);
      clearTimeout(t.current);
      t.current = setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section className="ev ev-cta" id="donate">
      <div className="ev-w">
        <div className="ev-cb">
          <div>
            <span className="ev-k">Make a Difference</span>
            <h2>Your kindness can change a life today</h2>
            <p>Every donation goes toward education, health and development work for poor and deserving families across Pakistan.</p>
            <div className="ev-ca">
              <Link className="ev-btn" to="/get-involved/donation">Donate now &rarr;</Link>
              <a className="ev-gh" href="tel:+923459333318">or call +92 345 9333318</a>
            </div>
            <div className="ev-bank">
              <div>
                <small>Allied Bank &middot; Education Health / Development Foundation</small>
                <b id="ev-acc">{bank.account}</b>
              </div>
              <button type="button" id="ev-copy" className={copied ? 'ok' : ''} onClick={copy}>
                {copied ? 'Copied ✓' : 'Copy'}
              </button>
            </div>
            <ul className="ev-tru"><li>Registered Trust</li><li>Since 2002</li><li>41 units</li></ul>
          </div>
          <div className="ev-fan" aria-hidden="true">
            <figure className="ev-f a"><img loading="lazy" src={IMG.education} alt="" /><figcaption>Education</figcaption></figure>
            <figure className="ev-f b"><img loading="lazy" src={IMG.health} alt="" /><figcaption>Health</figcaption></figure>
            <figure className="ev-f c"><img loading="lazy" src={IMG.water} alt="" /><figcaption>Development</figcaption></figure>
          </div>
        </div>
      </div>
    </section>
  );
}

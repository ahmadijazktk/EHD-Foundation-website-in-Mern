import { Link } from 'react-router-dom';
import PageTitle from '../components/PageTitle.jsx';
import Icon from '../components/Icon.jsx';
import DonateCTA from '../components/home/DonateCTA.jsx';
import { usePageTitle } from '../hooks/usePageTitle.js';

const WAYS = [
  { to: '/get-involved/volunteer', icon: 'hands', title: 'Volunteer', text: 'Give your time and skills to our education, health and development work.', cta: 'Register as a volunteer' },
  { to: '/get-involved/collaboration', icon: 'handshake', title: 'Collaborate', text: 'Partner with EHD Foundation as an organization to reach more communities.', cta: 'Start a collaboration' },
  { to: '/get-involved/donation', icon: 'heart', title: 'Donate', text: 'Support poor and deserving families across Pakistan with your donation.', cta: 'Make a donation' },
];

export default function GetInvolved() {
  usePageTitle('Get Involved');
  return (
    <>
      <PageTitle eyebrow="Join Our Mission" sub="There are many ways to stand with us. Choose the one that suits you best.">
        Get Involved
      </PageTitle>
      <section className="pg-sec">
        <div className="pg-w">
          <ul className="gi-grid">
            {WAYS.map((w) => (
              <li key={w.to}>
                <Link to={w.to} className="gi-card">
                  <span className="gi-ico"><Icon name={w.icon} size={30} /></span>
                  <h2>{w.title}</h2>
                  <p>{w.text}</p>
                  <span className="pj-more">{w.cta} <Icon name="arrow" size={15} /></span>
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

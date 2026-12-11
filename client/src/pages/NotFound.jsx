import { Link } from 'react-router-dom';
import PageTitle from '../components/PageTitle.jsx';
import { usePageTitle } from '../hooks/usePageTitle.js';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <>
      <PageTitle eyebrow="Error 404">Page not found</PageTitle>
      <section className="pg-sec">
        <div className="pg-w pg-soon">
          <p>The page you are looking for does not exist or has moved.</p>
          <Link to="/" className="pg-btn">Back to home</Link>
        </div>
      </section>
    </>
  );
}

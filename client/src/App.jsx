import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Gallery from './pages/Gallery.jsx';
import Team from './pages/Team.jsx';
import Awards from './pages/Awards.jsx';
import Projects from './pages/Projects.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import GetInvolved from './pages/GetInvolved.jsx';
import Volunteer from './pages/Volunteer.jsx';
import Collaboration from './pages/Collaboration.jsx';
import Donation from './pages/Donation.jsx';
import NotFound from './pages/NotFound.jsx';

// Hidden dashboard at /admin (not linked anywhere). Loaded only when opened.
const AdminApp = lazy(() => import('./admin/AdminApp.jsx'));

export default function App() {
  return (
    <Routes>
      <Route path="admin/*" element={<Suspense fallback={null}><AdminApp /></Suspense>} />
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="team" element={<Team />} />
        <Route path="awards" element={<Awards />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:slug" element={<ProjectDetail />} />
        <Route path="get-involved" element={<GetInvolved />} />
        <Route path="get-involved/volunteer" element={<Volunteer />} />
        <Route path="get-involved/collaboration" element={<Collaboration />} />
        <Route path="get-involved/donation" element={<Donation />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

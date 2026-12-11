import HeroSlider from '../components/home/HeroSlider.jsx';
import WhoWeAre from '../components/home/WhoWeAre.jsx';
import Impact from '../components/home/Impact.jsx';
import ProjectsAccordion from '../components/home/ProjectsAccordion.jsx';
import Partners from '../components/home/Partners.jsx';
import DonateCTA from '../components/home/DonateCTA.jsx';
import { usePageTitle } from '../hooks/usePageTitle.js';

export default function Home() {
  usePageTitle();
  return (
    <div className="eh eh-js">
      <HeroSlider />
      <WhoWeAre />
      <Impact />
      <ProjectsAccordion />
      <Partners />
      <DonateCTA />
    </div>
  );
}

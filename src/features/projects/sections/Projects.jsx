import Reveal from '../../../shared/components/animations/Reveal.jsx';
import SectionWrapper from '../../../shared/components/layout/SectionWrapper.jsx';
import SectionHeading from '../../../shared/components/ui/SectionHeading.jsx';
import { projects } from '../data/projects.js';
import ProjectCard from '../components/ProjectCard.jsx';
import StaggerContainer from '../../../shared/components/animations/StaggerContainer.jsx';
import StaggerItem from '../../../shared/components/animations/StaggerItem.jsx';

export default function Projects() {
  return <SectionWrapper id="projects" spacing="spacious" className="border-t border-sky-200/70"><Reveal>
    <SectionHeading kicker="FEATURED PROJECTS & CASE STUDIES" description={<>A selection of projects made to learn,<br />solve problems, and make an impact.</>}>Things I've <span>built.</span></SectionHeading>
    <StaggerContainer className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">{projects.map((project) => <StaggerItem key={project.number}><ProjectCard project={project} /></StaggerItem>)}</StaggerContainer>
  </Reveal></SectionWrapper>;
}

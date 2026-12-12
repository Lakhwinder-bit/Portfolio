import { useState } from 'react';
import Reveal from '../../../shared/components/animations/Reveal.jsx';
import SectionWrapper from '../../../shared/components/layout/SectionWrapper.jsx';
import SectionHeading from '../../../shared/components/ui/SectionHeading.jsx';
import SkillCard from '../components/SkillCard.jsx';
import { skillGroups } from '../data/skills.js';
import StaggerContainer from '../../../shared/components/animations/StaggerContainer.jsx';
import StaggerItem from '../../../shared/components/animations/StaggerItem.jsx';

export default function Skills() {
  const [active, setActive] = useState('All');
  const filters = ['All', ...skillGroups.map(({ title }) => title)];
  const groups = active === 'All' ? skillGroups : skillGroups.filter(({ title }) => title === active);
  return <SectionWrapper id="skills" spacing="spacious"><Reveal>
    <div className="mb-7 flex flex-col items-center gap-6 border-b border-sky-200/70 pb-6">
      <SectionHeading className="mb-0 max-w-none" kicker="02 / WHAT I WORK WITH">Technical Skills <span>Quick View</span></SectionHeading>
      <div className="flex w-full flex-wrap justify-center gap-2" aria-label="Filter skill categories">{filters.map((filter) => <button type="button" key={filter} className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2.5 text-[10px] font-extrabold shadow-md shadow-slate-900/5 backdrop-blur-xl transition hover:-translate-y-0.5 sm:text-xs ${filter === active ? 'border-blue-300 bg-gradient-to-r from-blue-100 to-sky-100 text-blue-900 shadow-blue-500/15' : 'border-white bg-white/70 text-slate-600 hover:bg-white'}`} aria-pressed={filter === active} onClick={() => setActive(filter)}>{filter}{filter === 'All' && <small>({skillGroups.length})</small>}</button>)}</div>
    </div>
    <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">{groups.map((group) => <StaggerItem key={group.title}><SkillCard group={group} index={skillGroups.indexOf(group)} /></StaggerItem>)}</StaggerContainer>
  </Reveal></SectionWrapper>;
}

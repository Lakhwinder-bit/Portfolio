import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Reveal from '../../../shared/components/animations/Reveal.jsx';
import SectionWrapper from '../../../shared/components/layout/SectionWrapper.jsx';
import SectionHeading from '../../../shared/components/ui/SectionHeading.jsx';
import SkillCard from '../components/SkillCard.jsx';
import { skillGroups } from '../data/skills.js';

export default function Skills() {
  const [active, setActive] = useState('All');
  const reduceMotion = useReducedMotion();
  const filters = ['All', ...skillGroups.map(({ title }) => title)];
  const groups = active === 'All' ? skillGroups : skillGroups.filter(({ title }) => title === active);

  return <SectionWrapper id="skills" spacing="spacious"><Reveal>
    <div className="mb-7 flex flex-col items-center gap-6 border-b border-sky-200/70 pb-6">
      <SectionHeading className="mb-0 max-w-none" kicker="02 / WHAT I WORK WITH">Technical Skills <span>Quick View</span></SectionHeading>
      <div className="flex w-full flex-wrap justify-center gap-2" aria-label="Filter skill categories">
        {filters.map((filter) => <button
          type="button"
          key={filter}
          className={`inline-flex max-w-full items-center gap-1.5 rounded-full border px-3.5 py-2.5 text-[10px] font-extrabold shadow-md shadow-slate-900/5 backdrop-blur-xl transition hover:-translate-y-0.5 sm:text-xs ${filter === active ? 'border-blue-300 bg-gradient-to-r from-blue-100 to-sky-100 text-blue-900 shadow-blue-500/15' : 'border-white bg-white/70 text-slate-600 hover:bg-white'}`}
          aria-pressed={filter === active}
          onClick={() => setActive(filter)}
        >{filter}{filter === 'All' && <small>({skillGroups.length})</small>}</button>)}
      </div>
    </div>
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={active}
        className="grid min-w-0 grid-cols-1 items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-3"
        initial={reduceMotion ? false : 'hidden'}
        animate="visible"
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: .99 }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: reduceMotion ? 0 : .08 } } }}
      >
        {groups.map((group) => <motion.div
          key={group.title}
          className="min-w-0"
          variants={{ hidden: { opacity: 0, y: reduceMotion ? 0 : 14, scale: reduceMotion ? 1 : .985 }, visible: { opacity: 1, y: 0, scale: 1 } }}
          transition={{ duration: reduceMotion ? 0 : .32, ease: [.22, 1, .36, 1] }}
        ><SkillCard group={group} index={skillGroups.indexOf(group)} /></motion.div>)}
        {groups.length === 0 && <p className="col-span-full py-8 text-center text-sm text-slate-600">No skills in this category yet.</p>}
      </motion.div>
    </AnimatePresence>
  </Reveal></SectionWrapper>;
}

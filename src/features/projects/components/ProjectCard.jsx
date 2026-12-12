import { ArrowUpRight, Github } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../../../shared/components/ui/Button.jsx';
import TagList from '../../../shared/components/ui/TagList.jsx';

const themes = {
  blue: 'from-blue-300/90 to-blue-400/80 shadow-blue-500/20',
  pink: 'from-pink-300/90 to-pink-400/80 shadow-pink-500/20',
  peach: 'from-orange-100 to-orange-200/90 shadow-orange-500/15',
};

export default function ProjectCard({ project }) {
  return <motion.article className={`relative isolate flex h-full flex-col overflow-hidden rounded-[30px] border-2 border-white/95 bg-gradient-to-br shadow-xl ring-1 ring-white/60 backdrop-blur-2xl transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${themes[project.theme]}`} whileHover={{ y: -5 }} transition={{ duration: .22 }}>
    <a className="group relative block aspect-[1.62] overflow-hidden bg-sky-100" href={project.demo} target="_blank" rel="noreferrer" aria-label={'View ' + project.title + ' live demo'}>
      <img className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={project.image} alt={project.imageAlt} loading="lazy" />
      <span className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-transparent to-slate-950/50" />
      <span className="absolute left-4 top-4 rounded-full border border-white/90 bg-white/80 px-3 py-2 text-[9px] font-black uppercase tracking-wide text-slate-900 shadow-lg backdrop-blur-xl">{project.type}</span>
      <span className="absolute right-4 top-4 rounded-full border border-white/80 bg-gradient-to-r from-sky-600/95 to-cyan-400/95 px-3 py-2 text-[9px] font-black text-white shadow-lg backdrop-blur-xl">{project.technologies.slice(0, 2).join(' / ')}</span>
    </a>
    <div className="flex flex-1 flex-col p-5 sm:p-6"><h3 className="gradient-subheading text-xl font-black tracking-tight">{project.title}</h3><p className="mt-2 text-xs leading-6 text-slate-800">{project.description}</p>
      <TagList items={project.technologies} className="mt-auto min-h-16 content-start gap-2 border-t border-slate-900/10 pt-4 [&_span]:border-white [&_span]:bg-white/75 [&_span]:px-2.5 [&_span]:py-1.5 [&_span]:text-[10px]" />
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-900/10 pt-4"><Button href={project.demo} variant="glass" target="_blank" rel="noreferrer" icon={<ArrowUpRight size={15} />}>Live demo</Button><Button href={project.code} variant="text" target="_blank" rel="noreferrer" icon={<Github size={15} />}>Source code</Button></div>
    </div>
  </motion.article>;
}

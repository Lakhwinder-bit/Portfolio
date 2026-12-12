import { Code2, Component, Database, Server, ShieldCheck, Wrench } from 'lucide-react';
import TagList from '../../../shared/components/ui/TagList.jsx';

const icons = [Code2, Component, Server, Database, ShieldCheck, Wrench];
const themes = {
  blue: 'from-blue-300/95 to-blue-400/80 text-blue-950 shadow-blue-500/20',
  pink: 'from-pink-300/95 to-pink-400/80 text-pink-950 shadow-pink-500/20',
  peach: 'from-orange-100 to-orange-200/90 text-orange-950 shadow-orange-500/15',
  yellow: 'from-amber-200 to-yellow-300/90 text-amber-950 shadow-amber-500/20',
  aqua: 'from-cyan-100 to-cyan-200/90 text-cyan-950 shadow-cyan-500/20',
  mint: 'from-emerald-100 to-emerald-200/90 text-emerald-950 shadow-emerald-500/20',
};

export default function SkillCard({ group, index = 0 }) {
  const Icon = icons[index % icons.length];
  return <article className={`relative isolate flex min-h-[260px] flex-col overflow-hidden rounded-[30px] border-2 border-white/95 bg-gradient-to-br p-6 shadow-xl ring-1 ring-white/50 backdrop-blur-2xl transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${themes[group.theme]}`}>
    <span className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-white/35 via-transparent to-white/10" />
    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-900/10 pb-4"><div className="flex min-w-0 flex-1 items-center gap-2.5"><Icon size={19} className="shrink-0" /><h3 className="min-w-0 break-words text-xs font-black uppercase tracking-wide sm:text-sm">{group.title}</h3></div><span className="shrink-0 rounded-full border border-white/90 bg-white/80 px-3 py-1.5 text-[10px] font-black shadow-sm">{group.skills.length} Skills</span></div>
    <TagList items={group.skills} className="mt-auto gap-2.5 pt-6 [&_span]:border-white [&_span]:bg-white/75 [&_span]:px-3 [&_span]:py-2 [&_span]:text-slate-900" />
  </article>;
}

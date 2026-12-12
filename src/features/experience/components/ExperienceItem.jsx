import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import TagList from "../../../shared/components/ui/TagList.jsx";

const tones = [
  "from-orange-100 via-orange-50 to-rose-100/80 text-orange-950 shadow-orange-500/10",
  "from-cyan-100 via-sky-50 to-blue-100/80 text-cyan-950 shadow-cyan-500/10",
  "from-amber-100 via-yellow-50 to-orange-100/80 text-amber-950 shadow-amber-500/10",
];

export default function ExperienceItem({ item, index }) {
  const details = item.responsibilities || [item.description];
  return (
    <article
      className={`relative mb-10 rounded-[30px] border-2 border-white/95 bg-gradient-to-br p-5 shadow-xl ring-1 ring-white/60 backdrop-blur-2xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl sm:mb-14 sm:p-8 lg:p-10 ${tones[index % tones.length]}`}
    >
      <span
        aria-hidden="true"
        className="absolute -left-[45px] top-7 size-7 rounded-full border-4 border-white bg-blue-300 shadow-lg shadow-amber-500/20 sm:-left-[60px] sm:top-8 sm:size-9"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 rounded-[28px] bg-gradient-to-br from-white/40 via-transparent to-white/10"
      />
      <div className="flex flex-col justify-between gap-4 border-b border-slate-900/10 pb-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-black/60 mb-1 text-xs font-bold">
            {item.role}
          </p>
          <h3 className="text-black text-xl font-black leading-tight tracking-tight sm:text-2xl lg:text-3xl">
            {item.company}
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {item.period && (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/80 px-3.5 py-2 text-[10px] font-extrabold shadow-sm sm:text-xs">
              <CalendarDays size={15} />
              {item.period}
            </span>
          )}
          {item.location && (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/80 px-3.5 py-2 text-[10px] font-extrabold shadow-sm sm:text-xs">
              <MapPin size={15} />
              {item.location}
            </span>
          )}
        </div>
      </div>
      <ul className="my-4 space-y-2.5 pl-5 text-xs leading-6 text-slate-800 marker:text-slate-900 sm:my-5 sm:space-y-3 sm:text-sm">
        {details.map((detail) => (
          <li key={detail}>{detail}</li>
        ))}
      </ul>
      <div className="flex flex-wrap items-end justify-between gap-4 border-t border-slate-900/10 pt-4">
        <TagList
          items={item.technologies}
          className="gap-2 [&_span]:border-white [&_span]:bg-white/75 [&_span]:px-3 [&_span]:py-1.5 [&_span]:text-slate-900"
        />
        <ArrowUpRight size={18} className="hidden text-slate-700 sm:block" />
      </div>
    </article>
  );
}

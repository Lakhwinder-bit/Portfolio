import { GraduationCap } from 'lucide-react';

export default function EducationCard({ item }) {
  return (
    <article className="grid grid-cols-[40px_1fr] items-start gap-4 border-t border-sky-200/70 py-6 sm:grid-cols-[48px_1fr_auto] sm:gap-5">
      <span className="grid size-10 place-items-center rounded-2xl border border-white bg-gradient-to-br from-white to-sky-100 text-sky-700 shadow-md shadow-sky-500/10 ring-1 ring-sky-200/70 sm:size-12">
        <GraduationCap size={22} />
      </span>

      <div>
        <p className="mb-1.5 font-mono text-[10px] font-bold tracking-widest text-sky-700">
          {item.period.toUpperCase()}
        </p>

        <h3 className="gradient-subheading text-base font-extrabold sm:text-lg">
          {item.title}
        </h3>

        <p className="mt-1 text-sm font-semibold text-sky-800">
          {item.college}
        </p>

        <p className="mt-1.5 max-w-3xl text-xs leading-6 text-slate-600">
          {item.description}
        </p>
      </div>

      {item.status && (
        <span className="col-start-2 w-fit rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[9px] font-extrabold text-emerald-800 sm:col-start-auto">
          {item.status}
        </span>
      )}
    </article>
  );
}
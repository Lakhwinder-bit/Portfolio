import { PanelsTopLeft } from "lucide-react";

export default function SectionHeading({
  kicker,
  children,
  description,
  align = "center",
  className = "",
}) {
  const alignment = align === "left" ? "text-left" : "text-center";
  const descriptionAlignment = align === "left" ? "" : "mx-auto";
  return (
    <header className={`${alignment} mb-12 sm:mb-14 ${className}`}>
      {kicker && (
        <span className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-sky-200 bg-gradient-to-r from-sky-100/90 via-white to-cyan-50 px-4 py-2 text-[9px] font-black uppercase tracking-[.14em] text-sky-800 shadow-md shadow-sky-500/10 ring-1 ring-sky-200/70 backdrop-blur-xl sm:text-[10px]">
          
          {kicker}
        </span>
      )}
      <h2 className="gradient-heading text-[clamp(2.25rem,5.3vw,5rem)]  [&_span]:gradient-subheading">
        {children}
      </h2>
      {description && (
        <p
          className={`${descriptionAlignment} mt-5 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base`}
        >
          {description}
        </p>
      )}
    </header>
  );
}

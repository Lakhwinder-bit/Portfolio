export default function TagList({ items, className = "" }) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => (
        <span
          key={item}
          className="rounded-full border-2 border-white/95 bg-white/70 px-3 py-1.5 text-[10px] font-extrabold text-slate-800 shadow-md shadow-slate-900/10 ring-1 ring-white/60 backdrop-blur-xl sm:text-[11px]"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

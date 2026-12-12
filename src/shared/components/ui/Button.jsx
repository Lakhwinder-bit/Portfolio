import { forwardRef } from "react";

const styles = {
  primary:
    "border border-white/90 bg-gradient-to-br from-sky-600 via-sky-500 to-cyan-400 text-white shadow-lg shadow-sky-700/25 ring-1 ring-white/50 hover:shadow-xl hover:shadow-sky-600/30",
  glass:
    "rounded-full border border-white/75 bg-gradient-to-br from-white/55 via-white/25 to-sky-100/45 text-sky-950 shadow-[inset_0_1px_1px_rgba(255,255,255,.9),0_8px_22px_rgba(42,143,194,.16)] backdrop-blur-2xl ring-1 ring-white/30 hover:bg-white/65 hover:shadow-[inset_0_1px_1px_rgba(255,255,255,.95),0_12px_28px_rgba(42,169,220,.3)]",
  nav: "border border-white/90 bg-gradient-to-br from-sky-600 via-sky-500 to-blue-700 px-4 py-2.5 text-xs text-white shadow-md shadow-sky-700/25 ring-1 ring-white/60 hover:-translate-y-0.5",
  text: "border-0 bg-transparent px-1 py-1 text-sky-900 hover:text-sky-600",
};

const Button = forwardRef(function Button(
  {
    as: Element = "a",
    href,
    variant = "primary",
    icon,
    children,
    className = "",
    disabled = false,
    ...props
  },
  ref,
) {
  const base =
    "group relative isolate inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-[18px] px-6 py-4 text-sm font-extrabold transition duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 disabled:pointer-events-none disabled:opacity-50";
  const shine =
    variant === "text"
      ? ""
      : "before:absolute before:inset-y-0 before:-left-1/2 before:z-0 before:w-1/3 before:-skew-x-12 before:bg-white/40 before:blur-md before:transition-transform before:duration-700 group-hover:before:translate-x-[450%]";
  return (
    <Element
      ref={ref}
      href={Element === "a" ? href : undefined}
      className={`${base} ${styles[variant] || styles.primary} ${shine} ${className}`}
      disabled={Element === "button" ? disabled : undefined}
      aria-disabled={disabled || undefined}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      {icon && <span className="relative z-10 inline-flex">{icon}</span>}
    </Element>
  );
});

export default Button;

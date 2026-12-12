export default function PageContainer({
  as: Element = "div",
  children,
  className = "",
}) {
  return (
    <Element
      className={`mx-auto w-full max-w-[1500px] px-[clamp(1rem,4vw,4rem)] ${className}`}
    >
      {children}
    </Element>
  );
}

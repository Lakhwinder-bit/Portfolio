import PageContainer from "./PageContainer.jsx";

const spacing = {
  compact: "py-12 sm:py-16",
  standard: "py-16 sm:py-20 lg:py-24",
  spacious: "py-20 sm:py-24 lg:py-28",
};
const backgrounds = {
  default: "",
  muted: "bg-sky-100/30",
  glass: "bg-white/40 backdrop-blur-sm",
};

export default function SectionWrapper({
  as: Element = "section",
  id,
  children,
  spacing: size = "standard",
  background = "default",
  className = "",
}) {
  return (
    <Element
      id={id}
      className={`scroll-mt-[calc(env(safe-area-inset-top)+6rem)] ${spacing[size] || spacing.standard} ${backgrounds[background] || ""} ${className}`}
    >
      <PageContainer>{children}</PageContainer>
    </Element>
  );
}

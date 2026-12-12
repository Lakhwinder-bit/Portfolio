import Reveal from "../../../shared/components/animations/Reveal.jsx";
import SectionWrapper from "../../../shared/components/layout/SectionWrapper.jsx";
import SectionHeading from "../../../shared/components/ui/SectionHeading.jsx";
import EducationCard from "../components/EducationCard.jsx";
import { education } from "../data/education.js";

export default function Education() {
  return (
    <SectionWrapper
      id="education"
      spacing="spacious"
      className="border-t border-sky-200/70"
    >
      <Reveal>
        <SectionHeading kicker="EDUCATION">
          Always <span>learning.</span>
        </SectionHeading>
        <div className="mx-auto max-w-6xl">
          {education.map((item) => (
            <EducationCard key={item.title} item={item} />
          ))}
        </div>
      </Reveal>
    </SectionWrapper>
  );
}

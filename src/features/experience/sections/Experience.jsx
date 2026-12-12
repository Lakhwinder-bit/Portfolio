import Reveal from "../../../shared/components/animations/Reveal.jsx";
import SectionWrapper from "../../../shared/components/layout/SectionWrapper.jsx";
import SectionHeading from "../../../shared/components/ui/SectionHeading.jsx";
import ExperienceItem from "../components/ExperienceItem.jsx";
import { experience } from "../data/experience.js";
import StaggerContainer from "../../../shared/components/animations/StaggerContainer.jsx";
import StaggerItem from "../../../shared/components/animations/StaggerItem.jsx";

export default function Experience() {
  return (
    <SectionWrapper
      id="experience"
      spacing="spacious"
      className="border-t border-sky-200/70"
    >
      <Reveal>
        <div className="mx-auto max-w-[1280px]">
          <SectionHeading
            kicker="EXPERIENCE"
            description={
              <>
                A practice built through professional
                <br />
                work and hands-on projects.
              </>
            }
          >
            Where I've <span>grown.</span>
          </SectionHeading>
          <div className="relative mx-auto max-w-[1280px] pl-9 sm:pl-16">
            <div
              aria-hidden="true"
              className="absolute bottom-10 left-[5px] top-8 w-[3px] bg-slate-300 sm:left-[21px]"
            />
            <StaggerContainer>
              {experience.map((item, index) => (
                <StaggerItem key={item.company}>
                  <ExperienceItem item={item} index={index} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </Reveal>
    </SectionWrapper>
  );
}

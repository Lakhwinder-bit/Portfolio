import { ArrowUpRight } from 'lucide-react';
import Reveal from '../../../shared/components/animations/Reveal.jsx';
import SectionWrapper from '../../../shared/components/layout/SectionWrapper.jsx';
import SectionHeading from '../../../shared/components/ui/SectionHeading.jsx';
import { PROFILE } from '../../../shared/constants/profile.js';

export default function About() {
  return <SectionWrapper id="about" background="default" className="border-t border-sky-200/70"><Reveal>
    <SectionHeading kicker="01 / A LITTLE ABOUT ME">Curious by nature.<br /><span>Builder by choice.</span></SectionHeading>
    <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 md:gap-14"><div className="text-sm leading-8 text-slate-600"><p>I'm a Full Stack Developer focused on building modern, responsive web applications. I work across frontend and backend development, REST API integration, authentication systems, and database management.</p><a className="mt-4 inline-flex items-center gap-2 font-extrabold text-sky-800 transition hover:text-sky-500" href={'mailto:' + PROFILE.email}>Start a conversation <ArrowUpRight size={16} /></a></div><p className="text-sm leading-8 text-slate-600">I enjoy turning ideas into real-world applications with clean interfaces, maintainable code, and reliable backend architecture. I keep building on my skills as web technologies evolve.</p></div>
  </Reveal></SectionWrapper>;
}

import Navbar from '../shared/components/layout/Navbar.jsx';
import Button from '../shared/components/ui/Button.jsx';
import { Hero } from '../features/home/index.js';
import { About } from '../features/about/index.js';
import { Skills } from '../features/skills/index.js';
import { Experience } from '../features/experience/index.js';
import { Projects } from '../features/projects/index.js';
import { Education } from '../features/education/index.js';
import { Contact } from '../features/contact/index.js';
import { PROFILE } from '../shared/constants/profile.js';
import PageContainer from '../shared/components/layout/PageContainer.jsx';

export default function App() {
  return <><Navbar /><main><Hero /><About /><Skills /><Experience /><Projects /><Education /><Contact /></main><footer><PageContainer className="flex min-h-24 flex-wrap items-center justify-between gap-4 py-5 text-[10px] text-slate-500"><a className="flex items-center gap-2.5 font-extrabold text-slate-900" href="#home"><span className="grid size-8 place-items-center rounded-xl border border-white bg-gradient-to-br from-white to-blue-100 text-sky-800 shadow ring-1 ring-sky-200/70">L</span><span>Lakhwinder Singh<small className="block text-[8px] font-bold tracking-widest text-slate-500">PORTFOLIO / 2026</small></span></a><p>Designed and built by Lakhwinder Singh</p><Button href={PROFILE.resume} variant="text" download>Download resume <span>+</span></Button></PageContainer></footer></>;
}


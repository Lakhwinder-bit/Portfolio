import { ArrowUpRight, Github, Linkedin, Mail, Send, MessageCircle } from 'lucide-react';
import Reveal from '../../../shared/components/animations/Reveal.jsx';
import Button from '../../../shared/components/ui/Button.jsx';
import { PROFILE } from '../../../shared/constants/profile.js';
import SectionWrapper from '../../../shared/components/layout/SectionWrapper.jsx';
import SectionHeading from '../../../shared/components/ui/SectionHeading.jsx';
import useContactForm from '../hooks/useContactForm.js';

export default function Contact() {
  const { sent, handleSubmit } = useContactForm();
  return <SectionWrapper id="contact" spacing="spacious"><Reveal>
    <div className="rounded-[32px] border-2 border-white/95 bg-gradient-to-br from-sky-100 via-white to-blue-100 p-5 shadow-2xl shadow-sky-500/15 ring-1 ring-sky-200/60 sm:p-8 lg:p-12"><div className="grid items-start gap-10 lg:grid-cols-[1fr_.8fr] lg:gap-16"><div className="flex flex-col items-center text-center"><SectionHeading className="mb-6 max-w-none" kicker="LET'S MAKE SOMETHING GOOD" description="I am always open to a thoughtful conversation about building for the web.">Have a project in <span>mind?</span></SectionHeading><Button href={'mailto:' + PROFILE.email + '?subject=Portfolio%20inquiry'} icon={<ArrowUpRight size={16} />}>Say hello</Button></div>
      <div><div className="divide-y divide-sky-200/70 border-y border-sky-200/70">{[[Mail, 'EMAIL', PROFILE.email, 'mailto:' + PROFILE.email], [Linkedin, 'LINKEDIN', 'Connect with me', PROFILE.linkedin], [Github, 'GITHUB', 'Explore my code', PROFILE.github], [MessageCircle, 'WHATSAPP', PROFILE.phone, PROFILE.whatsapp]].map(([Icon, label, text, href]) => <a key={label} className="grid grid-cols-[24px_1fr_16px] items-center gap-3 py-3 text-slate-900 transition hover:text-sky-700" href={href} target={label === 'EMAIL' ? undefined : '_blank'} rel={label === 'EMAIL' ? undefined : 'noreferrer'}><Icon size={18} className="text-sky-700" /><span><small className="block text-[8px] font-bold tracking-[.16em] text-slate-500">{label}</small><span className="text-[11px] font-semibold">{text}</span></span><ArrowUpRight size={15} className="text-sky-700" /></a>)}</div>
        <form className="mt-5 grid gap-3 sm:grid-cols-2" onSubmit={handleSubmit}><label className="grid gap-1.5 text-[10px] font-bold text-slate-600">Name<input className="rounded-xl border border-sky-200 bg-white/80 px-3 py-2.5 text-xs text-slate-900 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200" name="name" autoComplete="name" required /></label><label className="grid gap-1.5 text-[10px] font-bold text-slate-600">Email<input className="rounded-xl border border-sky-200 bg-white/80 px-3 py-2.5 text-xs text-slate-900 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200" type="email" name="email" autoComplete="email" required /></label><label className="grid gap-1.5 text-[10px] font-bold text-slate-600 sm:col-span-2">Message<textarea className="resize-y rounded-xl border border-sky-200 bg-white/80 px-3 py-2.5 text-xs text-slate-900 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200" name="message" rows="3" required /></label><Button as="button" type="submit" className="justify-self-start" icon={<Send size={14} />}>{sent ? 'Open your email app' : 'Send a message'}</Button><p className="text-[9px] text-slate-500 sm:col-span-2">This opens your email app to send the message.</p></form>
      </div>
    </div>
    </div></Reveal></SectionWrapper>;
}


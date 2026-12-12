import { motion } from 'framer-motion';

export default function LaptopIllustration() {
  return <motion.div className="relative z-10 w-[min(560px,84vw)] [perspective:1200px] [transform-style:preserve-3d] drop-shadow-[0_42px_30px_rgba(2,132,199,0.2)]" aria-hidden="true" initial={{ opacity: 0, y: 36, rotateX: 10, rotateY: -7 }} animate={{ opacity: 1, y: 0, rotateX: 3, rotateY: -5 }} transition={{ duration: .9, ease: [.22, 1, .36, 1] }}>
    <div className="relative aspect-[1.55/1] rounded-t-[22px] border-[6px] border-b-[10px] border-slate-300 bg-gradient-to-br from-slate-50 to-slate-400 p-2 shadow-[inset_1px_2px_3px_white,5px_8px_18px_rgba(15,23,42,0.16)]">
      <div className="absolute inset-2 overflow-hidden rounded-lg border border-sky-300/40 bg-gradient-to-br from-sky-950 via-slate-900 to-cyan-950" />
      <div className="relative z-10 flex h-6 items-center gap-1.5 px-2 font-mono text-[8px] text-sky-100"><i className="size-1.5 rounded-full bg-rose-400" /><i className="size-1.5 rounded-full bg-amber-300" /><i className="size-1.5 rounded-full bg-emerald-400" /><span className="ml-2 opacity-80">lakhwinder.dev</span></div>
      <div className="relative z-10 flex h-[calc(100%-24px)] items-center justify-center overflow-hidden px-3 pb-3">
        <div className="h-full w-[86%] overflow-hidden rounded-lg border border-sky-200/60 bg-gradient-to-br from-white to-sky-100 p-2 text-left shadow-lg shadow-sky-950/20">
          <div className="flex items-center gap-2 border-b border-sky-900/10 pb-1"><span className="mr-auto text-[clamp(7px,0.8vw,10px)] font-black text-sky-700">LS</span><i className="h-1 w-6 rounded-full bg-blue-200" /><i className="h-1 w-6 rounded-full bg-blue-200" /><i className="h-1 w-6 rounded-full bg-blue-200" /></div>
          <div className="flex flex-col items-start py-[clamp(8px,1.8vw,20px)]"><small className="text-[clamp(5px,0.65vw,8px)] font-black tracking-[.15em] text-sky-600">HELLO, I'M</small><strong className="mt-0.5 text-[clamp(16px,2.7vw,31px)] font-black leading-none tracking-[-.06em] text-slate-900">Lakhwinder<br />Singh</strong><span className="mt-1 text-[clamp(6px,.8vw,9px)] font-semibold text-slate-600">Full Stack Developer</span><b className="mt-2 rounded bg-gradient-to-r from-sky-600 to-cyan-400 px-2 py-1 text-[clamp(5px,.6vw,7px)] tracking-wide text-white">VIEW PROJECTS <i className="not-italic">↗</i></b></div>
          <div className="grid grid-cols-3 gap-1"><span className="col-span-3 text-[clamp(5px,.55vw,7px)] font-extrabold tracking-widest text-slate-500">SELECTED WORK</span><i className="truncate rounded border border-sky-300/30 bg-white px-1 py-1.5 text-[clamp(5px,.6vw,7px)] font-bold not-italic text-sky-900">Auth</i><i className="truncate rounded border border-sky-300/30 bg-white px-1 py-1.5 text-[clamp(5px,.6vw,7px)] font-bold not-italic text-sky-900">Urban Thread</i><i className="truncate rounded border border-sky-300/30 bg-white px-1 py-1.5 text-[clamp(5px,.6vw,7px)] font-bold not-italic text-sky-900">Weather</i></div>
        </div>
        <div className="absolute bottom-[8%] right-[2%] w-[44%] rounded-lg border border-sky-300/50 bg-slate-950/95 p-2 text-left text-blue-100 shadow-xl shadow-slate-900/30">
          <div className="mb-1 flex items-center gap-1 border-b border-white/10 pb-1"><i className="size-1 rounded-full bg-rose-400" /><i className="size-1 rounded-full bg-amber-300" /><i className="size-1 rounded-full bg-emerald-400" /><span className="ml-1 font-mono text-[clamp(5px,.55vw,7px)] text-sky-200">profile.jsx</span></div>
          <code className="whitespace-nowrap font-mono text-[clamp(5px,.65vw,8px)] leading-[1.7] text-blue-100"><b className="text-purple-300">const</b> developer = {'{'}<br /><em className="text-sky-300 not-italic">name</em>: <strong className="font-normal text-emerald-300">'Lakhwinder Singh'</strong>,<br /><em className="text-sky-300 not-italic">role</em>: <strong className="font-normal text-emerald-300">'Full Stack Dev'</strong>,<br /><em className="text-sky-300 not-italic">build</em>: <strong className="font-normal text-emerald-300">'with purpose'</strong><br />{'}'}</code>
        </div>
      </div>
    </div>
    <div className="relative -mx-[8%] h-8 [clip-path:polygon(7%_0,93%_0,100%_78%,95%_100%,5%_100%,0_78%)] bg-gradient-to-b from-slate-100 via-slate-400 to-slate-200 shadow-[inset_0_2px_4px_white,0_5px_9px_rgba(15,23,42,0.16)]">
      <div className="absolute left-[31%] top-1 grid h-3 w-[38%] grid-cols-12 gap-[2px]">{Array.from({ length: 36 }, (_, i) => <i key={i} className="rounded-[1px] bg-slate-600/30" />)}</div>
      <div className="absolute left-[39%] top-[19px] h-2 w-[22%] rounded-b-lg border border-slate-500/20 bg-gradient-to-b from-slate-300 to-slate-100" />
      <span className="absolute bottom-1.5 right-[10%] text-[5px] font-black tracking-[.18em] text-slate-500">LS</span>
    </div>
  </motion.div>;
}

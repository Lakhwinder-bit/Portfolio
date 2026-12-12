import { useEffect, useState } from "react";
import { Download, Github, Linkedin, Menu, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { sectionLinks } from "../../../app/router.jsx";
import { PROFILE } from "../../constants/profile.js";
import Button from "../ui/Button.jsx";
import PageContainer from "./PageContainer.jsx";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 20);
      const current = sectionLinks.find(({ href }) => {
        const section = document.querySelector(href);
        return (
          section &&
          window.scrollY + 180 >= section.offsetTop &&
          window.scrollY + 180 < section.offsetTop + section.offsetHeight
        );
      });
      if (current) setActive(current.href.slice(1));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const closeMenu = () => setOpen(false);
  const socials = (
    <span className="flex items-center gap-2">
      <a
        className="grid size-9 place-items-center rounded-xl border border-sky-200/80 bg-white/80 text-sky-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-sky-50"
        href={PROFILE.github}
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
      >
        <Github size={17} />
      </a>
      <a
        className="grid size-9 place-items-center rounded-xl border border-sky-200/80 bg-white/80 text-sky-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-sky-50"
        href={PROFILE.linkedin}
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
      >
        <Linkedin size={17} />
      </a>
    </span>
  );
  const resume = (
    <Button
      href={PROFILE.resume}
      variant="nav"
      download
      onClick={closeMenu}
      icon={<Download size={14} />}
    >
      Download CV
    </Button>
  );
  return (
    <motion.header
      initial={reduceMotion ? false : { y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 px-0 transition-all duration-300 ${scrolled ? "border-b border-sky-200/70 bg-white/85 pt-[calc(env(safe-area-inset-top)+0.5rem)] pb-2 shadow-md shadow-sky-500/10 backdrop-blur-2xl" : "bg-transparent pt-[calc(env(safe-area-inset-top)+1rem)] pb-4 sm:pt-[calc(env(safe-area-inset-top)+1.25rem)] sm:pb-5"}`}
    >
      <PageContainer className="relative flex items-center justify-between">
        <a
          className="flex items-center gap-2.5 text-base font-black tracking-tight text-sky-800 sm:text-lg"
          href="#home"
          aria-label="Lakhwinder Singh, home"
        >
          <span className="grid size-10 place-items-center rounded-2xl border border-white bg-gradient-to-br from-white to-blue-100 text-lg text-blue-800 shadow-lg shadow-sky-500/15 ring-1 ring-sky-200/70">
            L
          </span>
          <span>
            Lakhwinder Singh
            <small className="block text-[8px] font-bold tracking-[.16em] text-slate-500">
              FULL STACK DEVELOPER
            </small>
          </span>
        </a>
        <button
          className="grid size-10 place-items-center rounded-xl border border-sky-200 bg-white text-sky-900 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-full z-50 mt-4 flex-col gap-1 rounded-3xl border border-sky-200/80 bg-white/95 p-3 shadow-xl shadow-sky-900/10 backdrop-blur-2xl md:absolute md:left-1/2 md:top-1/2 md:mt-0 md:flex md:-translate-x-1/2 md:-translate-y-1/2 md:flex-row md:items-center md:gap-1 md:rounded-full md:p-1.5 md:shadow-sm md:shadow-sky-500/5 w-fit`}
          aria-label="Main navigation"
        >
          {sectionLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className={`relative rounded-full px-4 py-2.5 text-xs font-bold transition ${active === item.href.slice(1) ? "text-sky-900" : "text-slate-600 hover:bg-sky-50 hover:text-sky-700"}`}
            >
              {active === item.href.slice(1) && (
                <motion.span
                  layoutId="active-nav"
                  className="absolute inset-0 -z-0 rounded-full border border-sky-300/60 bg-gradient-to-r from-sky-100 to-blue-100"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </a>
          ))}
          <div className="flex flex-col gap-3 border-t border-sky-100 px-2 pt-3 md:hidden">
            {socials}
            {resume}
          </div>
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          {socials}
          {resume}
        </div>
      </PageContainer>
    </motion.header>
  );
}

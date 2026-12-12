import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowUpRight,
  BriefcaseBusiness,
  Hand,
  PhoneCall,
} from "lucide-react";
import Button from "../../../shared/components/ui/Button.jsx";
import PageContainer from "../../../shared/components/layout/PageContainer.jsx";
import { PROFILE } from "../../../shared/constants/profile.js";

export default function Hero() {
  const reduceMotion = useReducedMotion();
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[730px] w-full items-center overflow-hidden bg-[linear-gradient(112deg,#e8f6ff_0%,#cceeff_48%,#a8e3fb_100%)] sm:min-h-[700px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_76%_35%,rgba(255,255,255,.72)_0%,rgba(137,216,250,.22)_34%,transparent_68%),radial-gradient(ellipse_at_13%_12%,rgba(255,255,255,.78)_0%,transparent_45%),radial-gradient(circle_at_53%_48%,rgba(255,255,255,.3),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%] bg-[linear-gradient(180deg,transparent,rgba(255,255,255,.5))]"
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[27%] w-full"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
      >
        <path
          d="M0 24C250 94 362 160 694 151c312-8 451-104 746-122v151H0Z"
          fill="rgba(255,255,255,.44)"
        />
        <path
          d="M0 26C250 96 362 162 694 153c312-8 451-104 746-122"
          fill="none"
          stroke="rgba(255,255,255,.68)"
          strokeWidth="2"
        />
      </svg>
      <PageContainer className="relative flex min-h-[560px] w-full items-center justify-center sm:min-h-[920px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[16%] -translate-x-1/2 select-none whitespace-nowrap bg-gradient-to-b from-white/90 via-sky-300/65 to-sky-500/35 bg-clip-text text-[clamp(2.8rem,13vw,10rem)] font-black uppercase leading-none tracking-[-.075em] text-transparent drop-shadow-[0_5px_1px_rgba(255,255,255,.65)] [text-shadow:0_3px_0_rgba(255,255,255,.6),0_12px_28px_rgba(30,117,170,.2)] max-sm:top-[27%]"
        >
          LAKHWINDER
        </div>
        <div className="pointer-events-none absolute left-1/2 top-[10%] z-10 w-[clamp(120px,16vw,205px)] -translate-x-1/2">
          <motion.div
            initial={reduceMotion ? false : { y: 0 }}
            animate={reduceMotion ? { y: 0 } : { y: [0, -18, 0, 35, 0] }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    y: {
                      duration: 3.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      times: [0, 0.25, 0.5, 0.75, 1],
                    },
                  }
            }
          >
            <img
              src="/images/hero-robot.png"
              alt=""
              aria-hidden="true"
              draggable="false"
              className="block h-auto w-full select-none object-contain drop-shadow-[0_22px_25px_rgba(28,119,165,.30)]"
            />
          </motion.div>
        </div>
        <motion.div
          className="relative z-20 mx-auto flex w-full max-w-3xl flex-col items-center px-1 pt-56 text-center sm:pt-52"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.65 }}
        >
    
          <h1 className="gradient-heading sm:-mt-20 text-[clamp(1.9rem,5.5vw,3rem)] font-extrabold leading-[1.06] tracking-[-.065em] drop-shadow-[0_4px_12px_rgba(52,132,190,.18)]">
            Building Digital Experiences That Make an Impact.
          </h1>
  
 
  
          <div className="mt-5 flex w-full flex-wrap items-center justify-center gap-3  sm:mt-6">
            <Button
              href="#projects"
              variant="glass"
              icon={<ArrowUpRight size={16} className="text-blue-700" />}
            >
              My Work
            </Button>
        
<Button
  variant="glass"
  href="tel:+916283058126"
  icon={<PhoneCall size={14} className="text-sky-700" />}
>
  Let's Connect
</Button>
              <Button
              href={PROFILE.resume}
              variant="glass"
              download
              icon={<ArrowDownToLine size={16} className="text-sky-700" />}
            >
              Download Resume
            </Button>
          </div>
 
        </motion.div>
      </PageContainer>
    </section>
  );
}

import { motion } from "framer-motion";
import Button from "./Button";
import BrowserWindow from "./BrowserWindow";
import MiniSite from "./MiniSite";
import { AVAILABLE } from "../lib/site";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
      <div
        className="pointer-events-none absolute -right-40 top-12 h-[32rem] w-[32rem] rounded-full bg-accent/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="container-px relative mx-auto grid max-w-7xl items-end gap-14 lg:grid-cols-[minmax(0,1.08fr)_minmax(22rem,0.92fr)] lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col gap-7"
        >
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-text-muted">
            <span className="h-px w-10 bg-accent" />
            {AVAILABLE
              ? "Currently taking on new projects"
              : "Currently unavailable for new projects"}
          </div>

          <h1 className="max-w-4xl font-display text-[clamp(3.5rem,8vw,8.8rem)] font-medium leading-[0.88] tracking-[-0.07em] text-text-primary">
            Digital work
            <span className="block pl-[10vw] text-text-secondary">with a point of view.</span>
          </h1>

          <div className="flex max-w-xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-sm text-base leading-relaxed text-text-secondary sm:text-lg">
              I design and build websites and interactive digital experiences for businesses, creators, and people with something worth putting online.
            </p>

            <div className="flex shrink-0 gap-3">
              <Button href="#work" variant="primary" showArrow>
                See My Work
              </Button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="relative h-[300px] sm:h-[420px] lg:h-[500px]"
        >
          <BrowserWindow
            url="ansh.build / selected work"
            className="absolute bottom-0 right-0 z-10 w-[92%] shadow-card sm:w-[88%]"
          >
            <div className="h-52 sm:h-72 lg:h-80">
              <MiniSite theme="personal" />
            </div>
          </BrowserWindow>

          <div className="absolute left-0 top-8 z-20 hidden border-l border-accent pl-3 font-mono text-[10px] uppercase leading-loose tracking-[0.2em] text-text-muted sm:block">
            <span className="block text-text-primary">01 / 04</span>
            <span className="block">Design + build</span>
            <span className="block">Scroll to explore</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

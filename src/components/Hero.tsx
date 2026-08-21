import { motion } from "framer-motion";
import Button from "./Button";
import BrowserWindow from "./BrowserWindow";
import MiniSite from "./MiniSite";

export default function Hero() {
  return (
    <section id="home" className="relative pt-32 sm:pt-40 pb-20 overflow-hidden">
      {/* ambient glow */}
      <div
        className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-accent/20 blur-[120px] pointer-events-none animate-glowPulse"
        aria-hidden="true"
      />

      <div className="container-px max-w-7xl mx-auto grid lg:grid-cols-[1.1fr_1fr] gap-16 items-center relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <div className="inline-flex items-center gap-2 w-fit rounded-full border border-border bg-surface px-3 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
            </span>
            <span className="text-xs text-text-secondary font-mono">
              Currently taking on new projects
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight text-gradient">
            I Build Websites That Make Ideas Look Good.
          </h1>

          <p className="text-lg text-text-secondary max-w-lg leading-relaxed">
            I design and build modern websites for businesses, creators, and
            people who want a better presence online.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Button href="#work" variant="primary" showArrow>
              See My Work
            </Button>
            <Button href="#contact" variant="secondary">
              Let's Talk
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="relative h-[420px] sm:h-[480px]"
        >
          <BrowserWindow
            url="business.site"
            className="absolute w-[78%] top-0 left-0 z-10 animate-float"
          >
            <div className="h-40 sm:h-44">
              <MiniSite theme="business" />
            </div>
          </BrowserWindow>

          <BrowserWindow
            url="myproduct.io"
            className="absolute w-[70%] top-[38%] right-0 z-20 shadow-glow"
          >
            <div className="h-36 sm:h-40">
              <MiniSite theme="product" />
            </div>
          </BrowserWindow>

          <BrowserWindow
            url="hello-imme.com"
            className="absolute w-[62%] bottom-0 left-[8%] z-30 animate-float [animation-delay:1.5s]"
          >
            <div className="h-32 sm:h-36">
              <MiniSite theme="personal" />
            </div>
          </BrowserWindow>
        </motion.div>
      </div>
    </section>
  );
}

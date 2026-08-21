import { motion } from "framer-motion";
import { SITE_FIRST_NAME } from "../lib/site";

export default function About() {
  return (
    <section id="about" className="py-14 sm:py-20">
      <div className="container-px max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative isolate overflow-hidden rounded-xl border border-border/80 bg-elevated shadow-card"
        >
          <div
            className="absolute -right-24 -top-32 h-80 w-80 rounded-full bg-accent/5 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative px-7 py-9 sm:px-12 sm:py-12 lg:px-16 lg:py-14">
            <div className="flex max-w-3xl flex-col gap-5">
              <span className="font-mono text-xs tracking-widest uppercase text-accent">
                About
              </span>
              <p className="text-2xl font-medium leading-[1.25] tracking-tight text-text-primary sm:text-3xl lg:text-4xl">
                Hey, I'm <span className="text-text-primary">{SITE_FIRST_NAME}</span> — I design and build websites, and I'm currently growing my portfolio. Open to taking on new projects.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

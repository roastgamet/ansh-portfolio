import { motion } from "framer-motion";
import { SITE_FIRST_NAME } from "../lib/site";
import { useLocalization } from "../i18n";

export default function About() {
  const { t } = useLocalization();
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
                {t("aboutEyebrow")}
              </span>
              <p className="text-2xl font-medium leading-[1.25] tracking-tight text-text-primary sm:text-3xl lg:text-4xl">
                {t("aboutText", { name: SITE_FIRST_NAME })}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

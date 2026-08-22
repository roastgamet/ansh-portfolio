import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import Button from "./Button";
import { STARTING_PRICE } from "../lib/site";
import { useLocalization } from "../i18n";

export default function Pricing() {
  const { t, formatPrice } = useLocalization();
  return (
    <section className="section-py bg-surface/40">
      <div className="container-px max-w-7xl mx-auto flex flex-col gap-14">
        <SectionHeading eyebrow={t("pricingEyebrow")} title={t("pricingTitle")} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="grid gap-8 rounded-lg border border-accent bg-accent/5 p-8 shadow-glow md:grid-cols-[1fr_auto] md:items-end md:p-10"
        >
          <div className="flex flex-col gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">{t("startingPoint")}</span>
            <h3 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {t("websitesStarting")} <span className="tabular-nums">{formatPrice(STARTING_PRICE)}</span>
            </h3>
            <p className="max-w-xl text-sm leading-relaxed text-text-secondary">
              {t("pricingDescription")}
            </p>
          </div>
          <Button href="#contact" variant="primary" showArrow className="w-full md:w-fit">
            {t("tellIdea")}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

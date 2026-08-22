import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { useLocalization } from "../i18n";

export default function HowItWorks() {
  const { t } = useLocalization();
  const steps = [
    { number: "01", title: t("step1"), description: t("step1d") },
    { number: "02", title: t("step2"), description: t("step2d") },
    { number: "03", title: t("step3"), description: t("step3d") },
    { number: "04", title: t("step4"), description: t("step4d") },
    { number: "05", title: t("step5"), description: t("step5d") },
  ];
  return (
    <section className="section-py bg-surface/40">
      <div className="container-px max-w-7xl mx-auto flex flex-col gap-14">
        <SectionHeading
          eyebrow={t("processEyebrow")}
          title={t("processTitle")}
          description={t("processDescription")}
        />

        <div className="grid md:grid-cols-5 gap-6 relative">
          <div
            className="hidden md:block absolute top-6 left-0 right-0 h-px bg-border"
            aria-hidden="true"
          />
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative flex flex-col gap-3"
            >
              <div className="w-12 h-12 rounded-full bg-bg border border-border flex items-center justify-center font-mono text-sm text-accent relative z-10">
                {step.number}
              </div>
              <h3 className="font-display font-semibold text-base">
                {step.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

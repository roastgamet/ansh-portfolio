import { motion } from "framer-motion";
import { Building2, Rocket, User, Sparkles } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { useLocalization } from "../i18n";

export default function Services() {
  const { t } = useLocalization();
  const services = [
    { icon: Building2, title: t("business"), description: t("businessDescription") },
    { icon: Rocket, title: t("landing"), description: t("landingDescription") },
    { icon: User, title: t("portfolio"), description: t("portfolioDescription") },
    { icon: Sparkles, title: t("custom"), description: t("customDescription") },
  ];
  return (
    <section id="services" className="section-py">
      <div className="container-px max-w-7xl mx-auto flex flex-col gap-14">
        <SectionHeading eyebrow={t("servicesEyebrow")} title={t("servicesTitle")} />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex flex-col gap-4 p-6 rounded-lg border border-border bg-surface hover:border-accent/40 transition-colors duration-300"
            >
              <div className="w-11 h-11 rounded-md bg-accent/10 flex items-center justify-center">
                <s.icon size={20} className="text-accent" />
              </div>
              <h3 className="font-display font-semibold text-lg">{s.title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {s.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

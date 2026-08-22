import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { useLocalization } from "../i18n";
import { STARTING_PRICE } from "../lib/site";

const faqKeys = [
  ["faq1q", "faq1a"], ["faq2q", "faq2a"], ["faq3q", "faq3a"],
  ["faq4q", "faq4a"], ["faq5q", "faq5a"], ["faq6q", "faq6a"], ["faq7q", "faq7a"],
] as const;

export default function FAQ() {
  const { t, formatPrice } = useLocalization();
  const [open, setOpen] = useState<number | null>(0);
  const faqs = faqKeys.map(([question, answer]) => ({
    q: t(question),
    a: t(answer, { price: formatPrice(STARTING_PRICE) }),
  }));

  return (
    <section id="faq" className="section-py bg-surface/40">
      <div className="container-px max-w-3xl mx-auto flex flex-col gap-12">
        <SectionHeading eyebrow={t("faqEyebrow")} title={t("faqTitle")} />

        <div className="flex flex-col gap-3">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                className="rounded-lg border border-border bg-surface overflow-hidden"
              >
                <h3>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-header-${i}`}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-medium text-text-primary">
                      {item.q}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-text-muted transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-accent" : ""
                      }`}
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-header-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-text-secondary text-sm leading-relaxed">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { formatPrice, STARTING_PRICE } from "../lib/site";

const faqs = [
  {
    q: "I don't know exactly what I want. Can you help?",
    a: "Yes — that's normal. We'll talk through what you're trying to achieve, I'll show you some directions, and we'll figure out the details together.",
  },
  {
    q: "How much does a website cost?",
    a: `Projects start at ${formatPrice(STARTING_PRICE)}, with final pricing negotiated based on scope and requirements.`,
  },
  {
    q: "How long will my website take?",
    a: "Most simple sites take 1–2 weeks. Larger or more custom projects take longer. I'll give you a realistic timeline once I understand the scope.",
  },
  {
    q: "Can I show you another website I like?",
    a: "Definitely — that's really helpful. Send me links or screenshots of anything you like and I'll use them as a starting point for the design direction.",
  },
  {
    q: "Can you add animations?",
    a: "Yes. I like using motion where it makes sense — scroll effects, hover interactions, smooth transitions — without overdoing it.",
  },
  {
    q: "Can you help me put the website online?",
    a: "Yes, I'll help you get it live, including domain setup and hosting if you need guidance there.",
  },
  {
    q: "What happens after I contact you?",
    a: "I'll reply and ask a few questions about your idea. If it's a good fit, I'll put together a plan and a price before any work starts.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-py bg-surface/40">
      <div className="container-px max-w-3xl mx-auto flex flex-col gap-12">
        <SectionHeading eyebrow="FAQ" title="Questions You Might Have" />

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

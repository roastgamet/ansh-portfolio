import { motion } from "framer-motion";
import { Check } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Button from "./Button";

const tiers = [
  {
    name: "Starter Website",
    price: "₹8,000",
    note: "Starting at",
    features: [
      "Simple personal websites",
      "Small businesses",
      "Basic landing pages",
    ],
    cta: "Tell me your idea",
  },
  {
    name: "Custom Website",
    price: "₹25,000",
    note: "Starting at",
    features: [
      "Multi-page websites",
      "More advanced designs",
      "Animations",
      "Custom sections",
    ],
    cta: "Tell me your idea",
    highlight: true,
  },
  {
    name: "Have Something Different?",
    price: null,
    note: null,
    features: [],
    cta: "Tell me what you need",
  },
];

export default function Pricing() {
  return (
    <section className="section-py bg-surface/40">
      <div className="container-px max-w-7xl mx-auto flex flex-col gap-14">
        <SectionHeading eyebrow="Pricing" title="Simple Starting Prices" />

        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`flex flex-col gap-6 p-8 rounded-lg border ${
                tier.highlight
                  ? "border-accent bg-accent/5 shadow-glow"
                  : "border-border bg-surface"
              }`}
            >
              <h3 className="font-display font-semibold text-xl">{tier.name}</h3>

              {tier.price ? (
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-text-muted">{tier.note}</span>
                  <span className="text-3xl font-display font-semibold">
                    {tier.price}
                  </span>
                </div>
              ) : (
                <p className="text-text-secondary text-sm leading-relaxed">
                  Every project is different — let's talk about what you need
                  and I'll figure out the right approach.
                </p>
              )}

              {tier.features.length > 0 && (
                <ul className="flex flex-col gap-2.5">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-text-secondary">
                      <Check size={15} className="text-accent shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-auto pt-2">
                <Button
                  href="#contact"
                  variant={tier.highlight ? "primary" : "secondary"}
                  showArrow
                  className="w-full"
                >
                  {tier.cta}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-text-muted text-sm">
          Every project is different, so I'll confirm the final price before
          starting.
        </p>
      </div>
    </section>
  );
}

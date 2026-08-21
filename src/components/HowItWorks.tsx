import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const steps = [
  {
    number: "01",
    title: "Tell Me Your Idea",
    description:
      "You tell me what you need, show me examples you like, and explain what you're trying to achieve.",
  },
  {
    number: "02",
    title: "We Figure Out The Design",
    description: "I'll create the structure and visual direction for the website.",
  },
  {
    number: "03",
    title: "I Build It",
    description: "I turn the design into a responsive, working website.",
  },
  {
    number: "04",
    title: "You Review It",
    description:
      "You tell me what you'd like changed and I'll make the agreed adjustments.",
  },
  {
    number: "05",
    title: "Launch",
    description: "Once everything looks good, the website is ready to go live.",
  },
];

export default function HowItWorks() {
  return (
    <section className="section-py bg-surface/40">
      <div className="container-px max-w-7xl mx-auto flex flex-col gap-14">
        <SectionHeading
          eyebrow="Process"
          title="How It Works"
          description="A simple, five-step process — designed so you always know what happens next."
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

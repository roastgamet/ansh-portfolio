import { motion } from "framer-motion";
import { Heart, Layers, MessageCircle, TrendingUp } from "lucide-react";
import SectionHeading from "./SectionHeading";

const reasons = [
  {
    icon: Heart,
    title: "I Actually Care About The Design",
    description:
      "I like paying attention to the small details that make a website feel polished.",
  },
  {
    icon: Layers,
    title: "Your Website Won't Be A Generic Template",
    description: "I'll build the design around what you're trying to achieve.",
  },
  {
    icon: MessageCircle,
    title: "You Can Talk To Me Directly",
    description:
      "No complicated agency process. You can simply explain what you want.",
  },
  {
    icon: TrendingUp,
    title: "I'm Building My Reputation",
    description:
      "Because I'm growing my portfolio, I'm focused on doing good work and making every project count.",
  },
];

export default function WhyWorkWithMe() {
  return (
    <section className="section-py">
      <div className="container-px max-w-7xl mx-auto flex flex-col gap-14">
        <SectionHeading eyebrow="Why Me" title="Why Work With Me?" />

        <div className="grid sm:grid-cols-2 gap-5">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex gap-4 p-6 rounded-lg border border-border bg-surface"
            >
              <div className="w-10 h-10 rounded-md bg-accent/10 flex items-center justify-center shrink-0">
                <r.icon size={18} className="text-accent" />
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-display font-semibold text-base">
                  {r.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {r.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

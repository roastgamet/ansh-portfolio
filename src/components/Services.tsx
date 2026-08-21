import { motion } from "framer-motion";
import { Building2, Rocket, User, Sparkles } from "lucide-react";
import SectionHeading from "./SectionHeading";

const services = [
  {
    icon: Building2,
    title: "Business Websites",
    description:
      "A clean website for your business so people can easily understand what you do and how to contact you.",
  },
  {
    icon: Rocket,
    title: "Landing Pages",
    description:
      "A focused page for a product, service, event, or idea — built to get one thing across clearly.",
  },
  {
    icon: User,
    title: "Portfolio Websites",
    description:
      "Personal websites for creators, freelancers, students, and professionals who want to be found.",
  },
  {
    icon: Sparkles,
    title: "Custom Websites",
    description:
      "Something more unique? We can build the design around your idea from the ground up.",
  },
];

export default function Services() {
  return (
    <section id="services" className="section-py">
      <div className="container-px max-w-7xl mx-auto flex flex-col gap-14">
        <SectionHeading eyebrow="Services" title="What I Can Build" />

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

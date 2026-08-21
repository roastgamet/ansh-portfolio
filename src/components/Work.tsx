import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import BrowserWindow from "./BrowserWindow";
import MiniSite from "./MiniSite";
import { projects } from "../data/projects";

const themes = ["business", "product", "personal"] as const;

export default function Work() {
  return (
    <section id="work" className="section-py bg-surface/40">
      <div className="container-px max-w-7xl mx-auto flex flex-col gap-14">
        <SectionHeading
          eyebrow="My Work"
          title="Things I've Built"
          description="Projects I've created to explore design and code — not client work, just proof I can build."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.a
              key={project.id}
              href={project.url ?? "#contact"}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group flex flex-col gap-4 rounded-lg"
            >
              <BrowserWindow
                url={`${project.id}.dev`}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-glow"
              >
                <div className="h-48">
                  <MiniSite theme={themes[i % themes.length]} />
                </div>
              </BrowserWindow>

              <div className="flex flex-col gap-2 px-1">
                <h3 className="font-display font-semibold text-lg">
                  {project.name}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.technologies.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] px-2 py-1 rounded-full bg-elevated border border-border text-text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 text-accent text-sm font-medium pt-2">
                  {project.url ? "View Project" : "View Case Study"}
                  <ArrowRight
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

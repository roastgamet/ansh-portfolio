import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import BrowserWindow from "./BrowserWindow";
import MiniSite from "./MiniSite";
import { projects } from "../data/projects";
import { useLocalization } from "../i18n";

const themes = ["business", "product", "personal"] as const;

export default function Work() {
  const { t } = useLocalization();
  return (
    <section id="work" className="section-py border-y border-border/60 bg-surface/30">
      <div className="container-px mx-auto flex max-w-7xl flex-col gap-14">
        <SectionHeading
          eyebrow={t("workEyebrow")}
          title={t("workTitle")}
          description={t("workDescription")}
        />

        <div className="flex flex-col">
          {projects.map((project, i) => (
            <motion.a
              key={project.id}
              href={project.url ?? "#contact"}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group grid gap-6 border-t border-border/70 py-8 md:grid-cols-[minmax(15rem,0.7fr)_minmax(0,1fr)] md:items-center md:gap-12 md:py-12"
            >
              <BrowserWindow
                url={`${project.id}.dev`}
                className="overflow-hidden transition-transform duration-500 group-hover:-translate-y-1 group-hover:shadow-glow"
              >
                <div className="h-48 sm:h-56">
                  <MiniSite theme={themes[i % themes.length]} />
                </div>
              </BrowserWindow>

              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-text-muted">
                  <span>0{i + 1} / {t("selectedWork")}</span>
                  <ArrowUpRight size={16} className="text-accent transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
                <h3 className="font-display text-2xl font-medium tracking-tight sm:text-4xl">
                  {project.name}
                </h3>
                <p className="max-w-lg text-text-secondary leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">
                  {project.technologies.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

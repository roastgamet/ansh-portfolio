import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";
import BrowserWindow from "./BrowserWindow";
import MiniSite from "./MiniSite";
import Button from "./Button";
import { demos, demoCategories, type DemoCategory } from "../data/demos";

const themeByCategory: Record<string, "business" | "product" | "personal" | "restaurant" | "fitness" | "ecommerce"> = {
  Automotive: "business",
  Restaurant: "restaurant",
  Technology: "product",
  Sports: "fitness",
};

function DemoTag({ label }: { label: string }) {
  return (
    <span className="font-mono text-[11px] px-2 py-1 rounded-full bg-elevated border border-border text-text-muted">
      {label}
    </span>
  );
}

function DemoLink({ url }: { url: string }) {
  return (
    <a
      href={url}
      className="group/link inline-flex items-center gap-1.5 text-accent text-sm font-medium"
    >
      View Demo
      <ArrowRight size={14} className="transition-transform duration-200 group-hover/link:translate-x-1" />
    </a>
  );
}

export default function DemoWebsites() {
  const [filter, setFilter] = useState<DemoCategory | "All">("All");

  const featured = demos.find((d) => d.featured) ?? demos[0];
  const filteredDemos = filter === "All" ? demos : demos.filter((d) => d.category === filter);
  const rest = useMemo(
    () => filter === "All" ? filteredDemos.filter((d) => d.id !== featured.id) : filteredDemos,
    [filter, filteredDemos, featured.id]
  );

  return (
    <section id="demos" className="section-py">
      <div className="container-px max-w-7xl mx-auto flex flex-col gap-14">
        <SectionHeading
          eyebrow="Demo Websites"
          title="Want to see what I can build?"
          description="Explore some website concepts I've created to show different styles, industries, and possibilities. These are demos, not client work."
        />

        {/* Featured demo */}
        {filter === "All" && <div className="grid lg:grid-cols-2 gap-8 items-center rounded-xl border border-border bg-surface p-6 sm:p-8">
          <BrowserWindow url={featured.url} className="shadow-glow">
            <div className="h-64 sm:h-80">
              <MiniSite theme={themeByCategory[featured.category]} />
            </div>
          </BrowserWindow>

          <div className="flex flex-col gap-4">
            <span className="font-mono text-xs tracking-widest uppercase text-accent">
              Featured Demo
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-semibold">
              {featured.name}
            </h3>
            <p className="text-text-secondary leading-relaxed">
              {featured.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {featured.technologies.map((t) => (
                <DemoTag key={t} label={t} />
              ))}
            </div>
            <div className="pt-2">
              <Button href={featured.url} variant="primary" showArrow>
                View Full Demo
              </Button>
            </div>
          </div>
        </div>}

        {/* Filters */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter demos by category">
          {demoCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              aria-pressed={filter === cat}
              className={`font-mono text-xs px-4 py-2 rounded-full border transition-colors duration-200 ${
                filter === cat
                  ? "bg-accent border-accent text-white"
                  : "border-border text-text-secondary hover:text-text-primary hover:border-accent/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {rest.map((demo) => (
              <motion.div
                key={demo.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col gap-4"
              >
                <BrowserWindow
                  url={demo.url}
                  className="transition-all duration-300 group-hover:-translate-y-1 group-hover:border-accent/40 group-hover:shadow-glow"
                >
                  <div className="h-40 relative">
                    <MiniSite theme={themeByCategory[demo.category]} />
                    <div className="absolute inset-0 bg-bg/0 group-hover:bg-bg/10 transition-colors duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-mono text-[11px] text-white/90 flex items-center gap-1.5 bg-black/40 rounded-full px-3 py-1.5">
                        <ExternalLink size={12} /> Open Demo
                      </span>
                    </div>
                  </div>
                </BrowserWindow>

                <div className="flex flex-col gap-2 px-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-semibold text-base">
                      {demo.name}
                    </h3>
                    <span className="font-mono text-[11px] text-text-muted">
                      {demo.category}
                    </span>
                  </div>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {demo.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {demo.technologies.map((t) => (
                      <DemoTag key={t} label={t} />
                    ))}
                  </div>
                  <div className="pt-1">
                    <DemoLink url={demo.url} />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {rest.length === 0 && (
          <p className="text-text-muted text-center py-8">
            No demos in this category yet.
          </p>
        )}

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 rounded-xl border border-border bg-surface p-8">
          <div className="flex flex-col gap-1 text-center sm:text-left">
            <h3 className="font-display font-semibold text-xl">
              Like what you see?
            </h3>
            <p className="text-text-secondary text-sm">
              These are just examples. I can create something specifically for
              your business, brand, or idea.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <Button href="#contact" variant="primary" showArrow>
              Let's Build Yours
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

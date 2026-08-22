import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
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

const accentByCategory: Record<DemoCategory, string> = {
  Automotive: "text-red-300",
  Sports: "text-lime-300",
  Restaurant: "text-orange-200",
  Technology: "text-sky-300",
};

function DemoTag({ label }: { label: string }) {
  return <span>{label}</span>;
}

export default function DemoWebsites() {
  const [filter, setFilter] = useState<DemoCategory | "All">("All");
  const [showAll, setShowAll] = useState(false);
  const featured = demos.find((demo) => demo.featured) ?? demos[0];
  const visibleDemos = useMemo(
    () => {
      const filtered = filter === "All" ? demos : demos.filter((demo) => demo.category === filter);
      return showAll || filter !== "All" ? filtered : filtered.slice(0, 2);
    },
    [filter, showAll],
  );

  return (
    <section id="demos" className="section-py">
      <div className="container-px mx-auto flex max-w-7xl flex-col gap-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Demo Websites"
            title="Four directions, one craft."
            description="A set of original concepts exploring how identity, motion, and interaction change with the project."
          />
          <span className="hidden max-w-[12rem] pb-1 text-right font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-text-muted lg:block">
            Scroll through the index
            <br />
            Open what catches you
          </span>
        </div>

        <div className="flex flex-wrap gap-x-6 border-b border-border/70" role="group" aria-label="Filter demos by category">
          {demoCategories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setFilter(category);
                if (category !== "All") setShowAll(true);
              }}
              aria-pressed={filter === category}
              className={`border-b-2 py-3 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-200 ${
                filter === category
                  ? "border-accent text-text-primary"
                  : "border-transparent text-text-muted hover:text-text-primary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {filter === "All" && (
            <motion.a
              key="featured"
              href={featured.url}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="group grid overflow-hidden border border-border/80 bg-surface/70 lg:grid-cols-[minmax(0,1.28fr)_minmax(18rem,0.72fr)]"
            >
              <div className="relative min-h-[18rem] overflow-hidden border-b border-border/70 p-4 sm:p-7 lg:border-b-0 lg:border-r">
                <div className="absolute left-7 top-7 z-10 font-mono text-[10px] uppercase tracking-[0.18em] text-white/60 sm:left-10 sm:top-10">
                  Featured / 01
                </div>
                <BrowserWindow url={featured.url} className="h-full transition-transform duration-700 group-hover:scale-[1.015]">
                  <div className="h-64 sm:h-80 lg:h-[27rem]">
                    <MiniSite theme={themeByCategory[featured.category]} />
                  </div>
                </BrowserWindow>
              </div>
              <div className="flex flex-col justify-between gap-10 p-7 sm:p-10 lg:p-12">
                <div className="flex flex-col gap-5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                    {featured.category} / Interactive concept
                  </span>
                  <h3 className="max-w-sm font-display text-4xl font-medium leading-[0.95] tracking-[-0.05em] sm:text-5xl">
                    {featured.name}
                  </h3>
                  <p className="max-w-sm leading-relaxed text-text-secondary">
                    {featured.description}
                  </p>
                </div>
                <div className="flex items-end justify-between gap-5 border-t border-border/70 pt-5">
                  <div className={`flex flex-wrap gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.12em] ${accentByCategory[featured.category]}`}>
                    {featured.technologies.map((technology) => <DemoTag key={technology} label={technology} />)}
                  </div>
                  <ArrowUpRight size={22} className="shrink-0 text-accent transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
              </div>
            </motion.a>
          )}
        </AnimatePresence>

        <div className="flex flex-col border-t border-border/70">
          {visibleDemos.filter((demo) => filter !== "All" || demo.id !== featured.id).map((demo, index) => (
            <motion.a
              key={demo.id}
              href={demo.url}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="group grid gap-6 border-b border-border/70 py-7 md:grid-cols-[4rem_minmax(12rem,0.8fr)_minmax(0,1.2fr)_auto] md:items-center md:gap-8 md:py-8"
            >
              <span className="font-mono text-xs text-text-muted">0{demos.indexOf(demo) + 1}</span>
              <div>
                <h3 className="font-display text-2xl font-medium tracking-tight">{demo.name}</h3>
                <span className={`font-mono text-[10px] uppercase tracking-[0.15em] ${accentByCategory[demo.category]}`}>
                  {demo.category}
                </span>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-text-secondary">{demo.description}</p>
              <div className="flex items-center justify-between gap-6 md:justify-end">
                <div className="hidden gap-3 font-mono text-[10px] uppercase tracking-[0.1em] text-text-muted lg:flex">
                  {demo.technologies.map((technology) => <DemoTag key={technology} label={technology} />)}
                </div>
                <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-text-primary">
                  Open demo
                  <ExternalLink size={14} className="text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        {visibleDemos.length === 0 && <p className="py-8 text-center text-text-muted">No demos in this category yet.</p>}

        {filter === "All" && !showAll && demos.length > visibleDemos.length && (
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="group self-start border-b border-accent pb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-text-primary transition-colors hover:text-accent"
          >
            View all projects
            <ArrowUpRight size={14} className="ml-2 inline transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        )}

        <div className="flex flex-col items-start justify-between gap-6 border-t border-border/70 pt-8 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-2xl font-medium tracking-tight">Like what you see?</h3>
            <p className="mt-1 text-sm text-text-secondary">I can create something specific to your business, brand, or idea.</p>
          </div>
          <Button href="#contact" variant="primary" showArrow>Let's Build Yours</Button>
        </div>
      </div>
    </section>
  );
}

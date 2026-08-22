import { useState, useEffect, useRef } from "react";
import { useLocalization } from "../i18n";
import { demoT } from "../i18n/demos";

const HERO_IMG =
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?fm=jpg&q=80&w=2200&auto=format&fit=crop";
const BW_IMG =
  "https://images.unsplash.com/photo-1646492169621-d8da8016354a?fm=jpg&q=80&w=1800&auto=format&fit=crop";
const TRAINER_1 =
  "https://images.unsplash.com/photo-1709315859957-3b3583bf364c?fm=jpg&q=80&w=900&auto=format&fit=crop";
const TRAINER_2 =
  "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?fm=jpg&q=80&w=900&auto=format&fit=crop";

const PROGRAMS = [
  { key: "fitnessProgram1", tag: "4x / week", desc: "strengthDesc" },
  { key: "fitnessProgram2", tag: "3x / week", desc: "conditioningDesc" },
  { key: "fitnessProgram3", tag: "5x / week", desc: "hybridDesc" },
];

const TRAINERS = [
  { name: "Marcus Ade", role: "strengthCoach", img: TRAINER_1 },
  { name: "Priya Nair", role: "conditioningCoach", img: TRAINER_2 },
];

const SCHEDULE = [
  { day: "Mon", class: "Strength — Lower" },
  { day: "Tue", class: "Conditioning" },
  { day: "Wed", class: "Strength — Upper" },
  { day: "Thu", class: "Rest / Mobility" },
  { day: "Fri", class: "Hybrid Circuit" },
  { day: "Sat", class: "Open Gym" },
];

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); io.unobserve(el); } },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, className = "", delay = 0 }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        transition: `opacity 650ms cubic-bezier(.16,1,.3,1) ${delay}ms, transform 650ms cubic-bezier(.16,1,.3,1) ${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
      }}
    >
      {children}
    </div>
  );
}

export default function FitnessAcademy() {
  const { language } = useLocalization();
  const [scrolled, setScrolled] = useState(false);
  const [activeProgram, setActiveProgram] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0d0e0c] text-[#f5f5f0] font-body antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700&display=swap');
        .font-display { font-family: 'Anton', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        @media (prefers-reduced-motion: reduce) { *{animation:none!important;transition:none!important;} }
      `}</style>

      {/* NAV */}
      <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#0d0e0c]/92 backdrop-blur border-b border-white/10 py-3" : "py-6"}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <span className="font-display text-xl tracking-wide">
            FORGE <span className="text-[#d4ff3f]">ACADEMY</span>
          </span>
          <div className="hidden md:flex items-center gap-8 text-xs tracking-[0.15em] text-white/60 uppercase font-semibold">
            <span>{demoT(language, "programs")}</span>
            <span>{demoT(language, "coaches")}</span>
            <span>{demoT(language, "schedule")}</span>
          </div>
          <button className="font-body text-xs tracking-[0.1em] uppercase font-bold bg-[#d4ff3f] text-[#0d0e0c] px-5 py-2.5 hover:bg-white transition-colors">
            {demoT(language, "joinNow")}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative h-[100svh] w-full overflow-hidden">
        <img src={HERO_IMG} alt={demoT(language, "fitnessHeroAlt")} className="absolute inset-0 w-full h-full object-cover object-[center_30%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0e0c] via-[#0d0e0c]/50 to-[#0d0e0c]/20" />
        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex flex-col justify-end pb-24">
          <p className="font-body text-xs tracking-[0.35em] text-[#d4ff3f] mb-4 uppercase font-bold">{demoT(language, "noShortcuts")}</p>
          <h1 className="font-display leading-[0.85] text-[15vw] md:text-[7.5vw] uppercase">
            {demoT(language, "outwork").split("\n").map((line) => <span key={line} className="block">{line}</span>)}
          </h1>
          <p className="font-body text-white/60 max-w-md mt-6 text-sm md:text-base">
            {demoT(language, "fitnessHero")}
          </p>
          <div className="flex items-center gap-4 mt-8">
            <button className="font-body text-xs tracking-[0.1em] uppercase font-bold bg-[#d4ff3f] text-[#0d0e0c] px-7 py-4 hover:bg-white transition-colors">
              {demoT(language, "startTraining")}
            </button>
            <button className="font-body text-xs tracking-[0.1em] uppercase font-bold text-white/70 hover:text-white transition-colors">
              {demoT(language, "seePrograms")}
            </button>
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-32">
        <Reveal>
          <p className="font-body text-xs tracking-[0.3em] text-[#d4ff3f] mb-3 uppercase font-bold">01 — {demoT(language, "programs")}</p>
          <h2 className="font-display text-4xl md:text-6xl uppercase mb-14">{demoT(language, "pickLane")}</h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {PROGRAMS.map((p, i) => (
            <Reveal key={p.name} delay={i * 90}>
              <button
                onMouseEnter={() => setActiveProgram(i)}
                className={`w-full text-left p-8 border transition-all duration-300 h-full ${
                  activeProgram === i
                    ? "bg-[#d4ff3f] text-[#0d0e0c] border-[#d4ff3f] -translate-y-2"
                    : "bg-[#16170f] border-white/10 hover:border-white/30"
                }`}
              >
                <span className={`font-body text-xs font-bold tracking-[0.15em] uppercase ${activeProgram === i ? "text-[#0d0e0c]/60" : "text-white/40"}`}>
                  {p.tag}
                </span>
                <h3 className="font-display text-3xl uppercase mt-3 mb-3">{demoT(language, p.key)}</h3>
                <p className={`font-body text-sm leading-relaxed ${activeProgram === i ? "text-[#0d0e0c]/70" : "text-white/50"}`}>
                  {demoT(language, p.desc)}
                </p>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TRAINERS */}
      <section className="bg-[#16170f] border-y border-white/10 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <p className="font-body text-xs tracking-[0.3em] text-[#d4ff3f] mb-3 uppercase font-bold">02 — {demoT(language, "coaches")}</p>
            <h2 className="font-display text-4xl md:text-6xl uppercase mb-14">{demoT(language, "learnLifters")}</h2>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-8">
            {TRAINERS.map((t, i) => (
              <Reveal key={t.name} delay={i * 100}>
                <div className="group relative overflow-hidden">
                  <img src={t.img} alt={t.name} className="w-full h-[45vh] object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0e0c] via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6">
                    <h3 className="font-display text-2xl uppercase">{t.name}</h3>
                    <p className="font-body text-xs tracking-[0.15em] text-[#d4ff3f] uppercase font-bold mt-1">{demoT(language, t.role)}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MEMBERSHIP PREVIEW */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">
        <Reveal className="order-2 md:order-1">
          <p className="font-body text-xs tracking-[0.3em] text-[#d4ff3f] mb-3 uppercase font-bold">03 — {demoT(language, "membership")}</p>
          <h2 className="font-display text-4xl md:text-5xl uppercase mb-6">{demoT(language, "membershipDemo")}</h2>
          <p className="font-body text-white/60 leading-relaxed mb-6">
            {demoT(language, "membershipDesc")}
          </p>
          <ul className="space-y-3 font-body text-sm text-white/70">
            {["unlimitedClasses", "openGymIncluded", "progressTracked"].map((f) => (
              <li key={f} className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 bg-[#d4ff3f]" />
                {demoT(language, f)}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={100} className="order-1 md:order-2 overflow-hidden">
          <img src={BW_IMG} alt={demoT(language, "fitnessGymAlt")} className="w-full h-[50vh] object-cover" />
        </Reveal>
      </section>

      {/* SCHEDULE */}
      <section className="bg-[#16170f] border-y border-white/10">
        <div className="max-w-4xl mx-auto px-6 py-24 md:py-32">
          <Reveal>
            <p className="font-body text-xs tracking-[0.3em] text-[#d4ff3f] mb-3 uppercase font-bold text-center">04 — {demoT(language, "schedule")}</p>
            <h2 className="font-display text-4xl md:text-6xl uppercase mb-14 text-center">{demoT(language, "thisWeek")}</h2>
          </Reveal>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {SCHEDULE.map((s, i) => (
              <Reveal key={s.day} delay={i * 50}>
                <div className="flex items-center justify-between py-5 px-2 hover:bg-white/5 transition-colors">
                  <span className="font-display text-xl uppercase w-20">{s.day}</span>
                  <span className="font-body text-sm text-white/60">{s.class}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative py-28 md:py-36 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-25" style={{ background: "radial-gradient(circle at 50% 100%, #d4ff3f33, transparent 60%)" }} />
        <div className="relative max-w-2xl mx-auto px-6">
          <Reveal>
            <h2 className="font-display text-4xl md:text-6xl uppercase mb-6">{demoT(language, "firstFree")}</h2>
            <p className="font-body text-white/50 mb-9">
              A design demo built to show what a high-energy fitness site can feel like.
            </p>
            <button className="font-body text-xs tracking-[0.1em] uppercase font-bold bg-[#d4ff3f] text-[#0d0e0c] px-8 py-4 hover:bg-white transition-colors">
              Claim Your Session →
            </button>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 font-body text-xs text-white/30">
          <span>{demoT(language, "fitnessFooter")}</span>
          <span>Design demo 03 / 08</span>
        </div>
      </footer>
    </div>
  );
}

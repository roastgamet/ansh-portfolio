import { useState, useEffect, useRef } from "react";

const HERO_IMG =
  "https://images.unsplash.com/photo-1572885804161-758436fcc8bd?fm=jpg&q=80&w=2200&auto=format&fit=crop";
const SIDE_IMG =
  "https://images.unsplash.com/photo-1528597469186-bddab681a37f?fm=jpg&q=80&w=2200&auto=format&fit=crop";

const PAINTS = [
  { name: "Isle of Man Green", hex: "#0f3d2e" },
  { name: "Sao Paulo Yellow", hex: "#e0a800" },
  { name: "Frozen Brooklyn Grey", hex: "#5a5f66" },
  { name: "Jet Black", hex: "#0b0c0e" },
];

const SPECS = [
  { label: "0–100 km/h", value: "3.5", unit: "s" },
  { label: "Power", value: "530", unit: "hp" },
  { label: "Torque", value: "650", unit: "Nm" },
  { label: "Top speed", value: "290", unit: "km/h" },
];

const FEATURES = [
  {
    title: "S58 Twin-Turbo Inline-6",
    text: "3.0-litre straight-six, twin mono-scroll turbos, forged internals built for sustained track abuse.",
  },
  {
    title: "M Carbon Ceramic Brakes",
    text: "Gold-caliper carbon ceramics shed heat fast and cut unsprung weight at every corner.",
  },
  {
    title: "Active M Differential",
    text: "Electronically controlled locking diff reads slip in milliseconds and redistributes torque.",
  },
  {
    title: "Carbon Fibre Roof",
    text: "Lowers the centre of gravity and trims weight right where it matters most for rotation.",
  },
];

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.unobserve(el);
        }
      },
      { threshold: 0.2 }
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
        transition: `opacity 700ms cubic-bezier(.16,1,.3,1) ${delay}ms, transform 700ms cubic-bezier(.16,1,.3,1) ${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
      }}
    >
      {children}
    </div>
  );
}

export default function BMWM4Experience() {
  const [angle, setAngle] = useState("front");
  const [paint, setPaint] = useState(PAINTS[0]);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: px * 10, y: py * -10 });
  };

  return (
    <div className="min-h-screen bg-[#08090a] text-[#f2f1ee] font-sans antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;700;900&family=Inter:wght@400;500;600&display=swap');
        .font-display { font-family: 'Archivo', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        @media (prefers-reduced-motion: reduce) {
          * { animation: none !important; transition: none !important; }
        }
        .grain::before {
          content: "";
          position: absolute; inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E");
          pointer-events: none;
        }
      `}</style>

      {/* NAV */}
      <nav
        className={`fixed top-0 inset-x-0 z-50 font-body transition-all duration-300 ${
          scrolled ? "bg-[#08090a]/90 backdrop-blur border-b border-white/10 py-3" : "py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <span className="font-display font-black tracking-[0.15em] text-sm">
            M4 <span className="text-[#c8102e]">COMPETITION</span>
          </span>
          <div className="hidden md:flex items-center gap-8 text-xs tracking-[0.15em] text-white/60">
            <span>PERFORMANCE</span>
            <span>SHOWCASE</span>
            <span>CONFIGURE</span>
          </div>
          <button className="text-xs tracking-[0.15em] border border-white/25 px-4 py-2 hover:border-[#c8102e] hover:text-[#c8102e] transition-colors">
            ENQUIRE →
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative h-[100svh] w-full overflow-hidden grain">
        <img
          src={HERO_IMG}
          alt="BMW M4 Competition, front three-quarter, studio lighting"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08090a] via-[#08090a]/30 to-[#08090a]/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08090a]/70 via-transparent to-transparent" />
        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex flex-col justify-end pb-20">
          <p className="font-body text-xs tracking-[0.4em] text-[#c8102e] mb-4 animate-[fadein_1s_ease_forwards]">
            THE ALL-NEW
          </p>
          <h1 className="font-display font-black leading-[0.85] text-[16vw] md:text-[8.5vw] tracking-tight">
            M4
          </h1>
          <p className="font-body text-white/70 max-w-md mt-6 text-sm md:text-base">
            530 horsepower, one straight-six, and no interest in being subtle about it.
          </p>
          <div className="flex items-center gap-4 mt-8">
            <button className="font-body text-xs tracking-[0.15em] bg-[#c8102e] text-white px-6 py-3.5 hover:bg-[#a30d26] transition-colors">
              EXPLORE THE M4 →
            </button>
            <button className="font-body text-xs tracking-[0.15em] text-white/70 px-2 py-3.5 hover:text-white transition-colors">
              WATCH FILM
            </button>
          </div>
        </div>
        <div className="absolute bottom-8 right-6 z-10 font-body text-[10px] tracking-[0.3em] text-white/40 rotate-90 origin-right">
          SCROLL
        </div>
      </section>

      {/* SPECS STRIP */}
      <section className="border-y border-white/10 bg-[#0c0d0f]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4">
          {SPECS.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <div
                className={`py-10 md:py-14 ${
                  i !== 0 ? "md:border-l border-white/10" : ""
                } px-2`}
              >
                <div className="font-display font-black text-4xl md:text-5xl tabular-nums">
                  {s.value}
                  <span className="text-lg md:text-xl text-[#c8102e] ml-1">{s.unit}</span>
                </div>
                <div className="font-body text-xs tracking-[0.2em] text-white/40 mt-2 uppercase">
                  {s.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* INTERACTIVE SHOWCASE */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-32">
        <Reveal>
          <p className="font-body text-xs tracking-[0.3em] text-[#c8102e] mb-3">01 — SHOWCASE</p>
          <h2 className="font-display font-black text-3xl md:text-5xl max-w-xl mb-12">
            Every angle earns its place.
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <div
            onMouseMove={handleMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            className="relative rounded-sm overflow-hidden border border-white/10 bg-[#0c0d0f]"
            style={{ perspective: "1200px" }}
          >
            <div
              className="transition-transform duration-200 ease-out"
              style={{
                transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg) scale(1.02)`,
              }}
            >
              <img
                src={angle === "front" ? HERO_IMG : SIDE_IMG}
                alt={angle === "front" ? "M4 front view" : "M4 rear-quarter view"}
                className="w-full h-[50vh] md:h-[65vh] object-cover"
              />
            </div>
            <div
              className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-30"
              style={{ background: `radial-gradient(circle at 50% 40%, ${paint.hex}, transparent 60%)` }}
            />
            <div className="absolute bottom-6 left-6 flex gap-2">
              {["front", "rear"].map((a) => (
                <button
                  key={a}
                  onClick={() => setAngle(a)}
                  className={`font-body text-xs tracking-[0.15em] px-4 py-2 border transition-colors ${
                    angle === a
                      ? "bg-white text-black border-white"
                      : "border-white/30 text-white/70 hover:border-white"
                  }`}
                >
                  {a.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
          <p className="font-body text-xs text-white/30 mt-3">Move your cursor across the image.</p>
        </Reveal>
      </section>

      {/* FEATURES */}
      <section className="bg-[#0c0d0f] border-y border-white/10 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <p className="font-body text-xs tracking-[0.3em] text-[#c8102e] mb-3">02 — ENGINEERING</p>
            <h2 className="font-display font-black text-3xl md:text-5xl max-w-xl mb-14">
              Built from the track backward.
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-px bg-white/10">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 90}>
                <div className="bg-[#0c0d0f] p-8 h-full hover:bg-[#111214] transition-colors group">
                  <span className="font-display text-xs text-white/30">{`0${i + 1}`}</span>
                  <h3 className="font-display font-bold text-xl mt-3 mb-2 group-hover:text-[#c8102e] transition-colors">
                    {f.title}
                  </h3>
                  <p className="font-body text-sm text-white/50 leading-relaxed">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONFIGURATOR */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-32">
        <Reveal>
          <p className="font-body text-xs tracking-[0.3em] text-[#c8102e] mb-3">03 — CONFIGURE</p>
          <h2 className="font-display font-black text-3xl md:text-5xl max-w-xl mb-4">
            Pick a finish. See it come alive.
          </h2>
          <p className="font-body text-white/40 text-sm max-w-md mb-10">
            A concept preview of the paint palette — the ambient glow shifts with your selection.
          </p>
        </Reveal>
        <Reveal delay={100}>
          <div
            className="relative rounded-sm overflow-hidden border border-white/10 h-[40vh] md:h-[50vh]"
            style={{ background: `radial-gradient(circle at 30% 30%, ${paint.hex}33, #0c0d0f 65%)` }}
          >
            <img src={SIDE_IMG} alt="BMW M4 studio side profile" className="absolute inset-0 w-full h-full object-cover opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08090a] via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <div>
                <div className="font-display font-bold text-lg">{paint.name}</div>
                <div className="font-body text-xs text-white/40">Concept finish</div>
              </div>
              <div className="flex gap-3">
                {PAINTS.map((p) => (
                  <button
                    key={p.name}
                    onClick={() => setPaint(p)}
                    aria-label={p.name}
                    className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${
                      paint.name === p.name ? "border-white scale-110" : "border-white/20"
                    }`}
                    style={{ backgroundColor: p.hex }}
                  />
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FINAL CTA */}
      <section className="relative border-t border-white/10 py-28 md:py-36 overflow-hidden">
        <div
          className="absolute inset-0 opacity-40"
          style={{ background: "radial-gradient(circle at 50% 100%, #c8102e22, transparent 60%)" }}
        />
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <Reveal>
            <h2 className="font-display font-black text-3xl md:text-5xl mb-6">
              This is a concept build, not a dealership.
            </h2>
            <p className="font-body text-white/50 mb-10 max-w-lg mx-auto">
              A design demo built to show what a premium automotive site can feel like — motion,
              restraint, and a clear point of view.
            </p>
            <button className="font-body text-xs tracking-[0.15em] bg-[#c8102e] text-white px-8 py-4 hover:bg-[#a30d26] transition-colors">
              BACK TO PORTFOLIO →
            </button>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 font-body text-xs text-white/30">
          <span>M4 Experience — concept demo, not affiliated with BMW AG.</span>
          <span>Design demo 01 / 08</span>
        </div>
      </footer>
    </div>
  );
}

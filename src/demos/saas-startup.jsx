import { useState, useEffect, useRef } from "react";

const FEATURES = [
  { title: "Live sync", desc: "Every change propagates across your team in real time, no refresh needed." },
  { title: "Smart automations", desc: "Trigger workflows from any event without writing a line of code." },
  { title: "Granular permissions", desc: "Control exactly who sees what, down to the individual field." },
  { title: "Open API", desc: "Build on top of your data with a fully typed, versioned API." },
];

const STEPS = [
  { n: "01", title: "Connect your stack", desc: "Link the tools your team already uses in a couple of clicks." },
  { n: "02", title: "Set your workflow", desc: "Define the rules once — automations handle the rest." },
  { n: "03", title: "Watch it run", desc: "Track everything from a single live dashboard." },
];

const PLANS = [
  { name: "Starter", price: "$0", period: "/mo", desc: "For solo builders getting started.", features: ["1 workspace", "Up to 3 members", "Community support"], highlight: false },
  { name: "Team", price: "$29", period: "/mo", desc: "For teams shipping together.", features: ["Unlimited workspaces", "Up to 25 members", "Priority support", "Advanced automations"], highlight: true },
  { name: "Scale", price: "Custom", period: "", desc: "For orgs with real scale needs.", features: ["SSO & audit logs", "Unlimited members", "Dedicated support"], highlight: false },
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
        transition: `opacity 700ms cubic-bezier(.16,1,.3,1) ${delay}ms, transform 700ms cubic-bezier(.16,1,.3,1) ${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
      }}
    >
      {children}
    </div>
  );
}

function DashboardMock() {
  const bars = [40, 65, 50, 80, 60, 90, 70];
  return (
    <div className="rounded-xl border border-white/10 bg-[#101018] shadow-[0_0_80px_-20px_rgba(99,102,241,0.35)] overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/[0.02]">
        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
        <span className="ml-3 text-[11px] text-white/30 font-body">app.flowbase.io/dashboard</span>
      </div>
      <div className="grid grid-cols-4 gap-px bg-white/5 p-px">
        <div className="col-span-1 bg-[#0c0c13] p-4 space-y-3">
          {["Overview", "Pipelines", "Automations", "Members", "Settings"].map((item, i) => (
            <div key={item} className={`text-xs font-body px-2 py-1.5 rounded ${i === 0 ? "bg-indigo-500/15 text-indigo-300" : "text-white/35"}`}>
              {item}
            </div>
          ))}
        </div>
        <div className="col-span-3 bg-[#0c0c13] p-6">
          <div className="flex items-center justify-between mb-6">
            <span className="text-sm font-body text-white/70 font-medium">Weekly throughput</span>
            <span className="text-[11px] font-body text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded">+18%</span>
          </div>
          <div className="flex items-end gap-2 h-28 mb-6">
            {bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-gradient-to-t from-indigo-500/70 to-cyan-400/70"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[["Active runs", "128"], ["Success rate", "99.2%"], ["Avg. latency", "84ms"]].map(([label, val]) => (
              <div key={label} className="rounded-lg bg-white/[0.03] p-3">
                <div className="text-[11px] font-body text-white/35">{label}</div>
                <div className="text-lg font-display text-white mt-1">{val}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SaaSStartup() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#08080c] text-[#e8e8ee] font-body antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        @media (prefers-reduced-motion: reduce) { *{animation:none!important;transition:none!important;} }
        .glow-grid {
          background-image: radial-gradient(circle at 1px 1px, rgba(255,255,255,0.06) 1px, transparent 0);
          background-size: 32px 32px;
        }
      `}</style>

      {/* NAV */}
      <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#08080c]/90 backdrop-blur border-b border-white/10 py-3" : "py-6"}`}>
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <span className="font-display font-bold text-lg">flowbase</span>
          <div className="hidden md:flex items-center gap-8 text-sm text-white/50">
            <span>Product</span>
            <span>How it works</span>
            <span>Pricing</span>
          </div>
          <button className="font-body text-sm font-medium bg-white text-[#08080c] px-4 py-2 rounded-md hover:bg-white/85 transition-colors">
            Start free
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative pt-40 pb-24 md:pt-52 md:pb-32 glow-grid overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(99,102,241,0.18), transparent)" }} />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-xs font-body text-white/50 border border-white/10 rounded-full px-3 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Now supporting real-time collaboration
            </span>
            <h1 className="font-display font-bold text-5xl md:text-7xl leading-[1.05] mb-6">
              Ship workflows,<br />not spreadsheets.
            </h1>
            <p className="font-body text-white/50 text-lg max-w-xl mx-auto mb-10">
              Flowbase connects your tools and automates the busywork, so your team can focus on
              the work that actually moves things forward.
            </p>
            <div className="flex items-center justify-center gap-4">
              <button className="font-body text-sm font-medium bg-white text-[#08080c] px-6 py-3 rounded-md hover:bg-white/85 transition-colors">
                Start free →
              </button>
              <button className="font-body text-sm font-medium text-white/60 hover:text-white transition-colors px-2 py-3">
                Watch demo
              </button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={150} className="relative max-w-4xl mx-auto px-6 mt-20">
          <DashboardMock />
        </Reveal>
      </section>

      {/* FEATURES */}
      <section className="max-w-6xl mx-auto px-6 py-24 md:py-32 border-t border-white/10">
        <Reveal>
          <p className="font-body text-xs tracking-[0.2em] text-indigo-400 mb-3 uppercase font-medium">Features</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl max-w-lg mb-14">Everything your team needs, nothing it doesn't.</h2>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-px bg-white/10 rounded-xl overflow-hidden">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 80}>
              <div className="bg-[#08080c] p-8 h-full hover:bg-white/[0.02] transition-colors">
                <div className="w-8 h-8 rounded-md bg-gradient-to-br from-indigo-500 to-cyan-400 mb-5" />
                <h3 className="font-display font-semibold text-lg mb-2">{f.title}</h3>
                <p className="font-body text-sm text-white/45 leading-relaxed">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-y border-white/10 bg-white/[0.015]">
        <div className="max-w-4xl mx-auto px-6 py-24 md:py-32">
          <Reveal>
            <p className="font-body text-xs tracking-[0.2em] text-indigo-400 mb-3 uppercase font-medium text-center">How it works</p>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-center mb-16">Live in under ten minutes.</h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-10">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 100}>
                <div className="text-center md:text-left">
                  <span className="font-display font-bold text-3xl text-white/15">{s.n}</span>
                  <h3 className="font-display font-semibold text-lg mt-3 mb-2">{s.title}</h3>
                  <p className="font-body text-sm text-white/45 leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="max-w-6xl mx-auto px-6 py-24 md:py-32">
        <Reveal>
          <p className="font-body text-xs tracking-[0.2em] text-indigo-400 mb-3 uppercase font-medium text-center">Pricing</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-center mb-14">Simple pricing, no surprises.</h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 90}>
              <div className={`rounded-xl p-7 h-full flex flex-col border ${p.highlight ? "border-indigo-400/50 bg-indigo-500/[0.06]" : "border-white/10 bg-white/[0.02]"}`}>
                {p.highlight && <span className="text-[11px] font-body font-medium text-indigo-300 mb-3">MOST POPULAR</span>}
                <h3 className="font-display font-semibold text-xl mb-1">{p.name}</h3>
                <p className="font-body text-sm text-white/40 mb-5">{p.desc}</p>
                <div className="mb-6">
                  <span className="font-display font-bold text-3xl">{p.price}</span>
                  <span className="font-body text-sm text-white/40">{p.period}</span>
                </div>
                <ul className="space-y-2.5 mb-8 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="font-body text-sm text-white/60 flex items-start gap-2">
                      <span className="text-indigo-400 mt-0.5">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <button className={`font-body text-sm font-medium py-2.5 rounded-md transition-colors ${p.highlight ? "bg-white text-[#08080c] hover:bg-white/85" : "border border-white/15 text-white hover:bg-white/5"}`}>
                  {p.name === "Scale" ? "Contact sales" : "Get started"}
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative border-t border-white/10 py-28 md:py-36 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-40" style={{ background: "radial-gradient(circle at 50% 100%, rgba(99,102,241,0.15), transparent 60%)" }} />
        <div className="relative max-w-2xl mx-auto px-6">
          <Reveal>
            <h2 className="font-display font-bold text-3xl md:text-5xl mb-6">Ready to automate the busywork?</h2>
            <p className="font-body text-white/45 mb-9">
              A design demo built to show what a clean, modern SaaS landing page can feel like.
            </p>
            <button className="font-body text-sm font-medium bg-white text-[#08080c] px-7 py-3.5 rounded-md hover:bg-white/85 transition-colors">
              Start free →
            </button>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 font-body text-xs text-white/30">
          <span>Flowbase — concept demo product.</span>
          <span>Design demo 04 / 08</span>
        </div>
      </footer>
    </div>
  );
}

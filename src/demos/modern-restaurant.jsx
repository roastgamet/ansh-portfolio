import { useState, useEffect, useRef } from "react";
import { useLocalization } from "../i18n";
import { demoT } from "../i18n/demos";

const HERO_IMG =
  "https://images.unsplash.com/photo-1762806883627-4bcbfad98a2c?fm=jpg&q=80&w=2200&auto=format&fit=crop";
const ATMOSPHERE_IMG =
  "https://images.unsplash.com/photo-1760982192590-de2b005bb4d5?fm=jpg&q=80&w=1800&auto=format&fit=crop";
const DISH_1 =
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?fm=jpg&q=80&w=1200&auto=format&fit=crop";
const DISH_2 =
  "https://images.unsplash.com/photo-1568600891621-50f697b9a1c7?fm=jpg&q=80&w=1200&auto=format&fit=crop";
const DISH_3 =
  "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?fm=jpg&q=80&w=1200&auto=format&fit=crop";

const DISHES = [
  { img: DISH_1, name: "dishScallop", note: "dishScallopNote" },
  { img: DISH_2, name: "dishRib", note: "dishRibNote" },
  { img: DISH_3, name: "dishTorte", note: "dishTorteNote" },
];

const MENU = [
  { section: "toStart", items: [
    { name: "burrata", price: "16" }, { name: "octopus", price: "22" }, { name: "mushroom", price: "18" },
  ]},
  { section: "mains", items: [
    { name: "scallopMain", price: "34" }, { name: "ribMain", price: "38" }, { name: "chicken", price: "29" },
  ]},
  { section: "toFinish", items: [
    { name: "torteMain", price: "13" }, { name: "cake", price: "12" },
  ]},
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
        transition: `opacity 800ms cubic-bezier(.16,1,.3,1) ${delay}ms, transform 800ms cubic-bezier(.16,1,.3,1) ${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
      }}
    >
      {children}
    </div>
  );
}

export default function ModernRestaurant() {
  const { language } = useLocalization();
  const text = (key) => demoT(language, `restaurant.${key}`);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#1a1511] text-[#f2e9db] font-body antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Inter:wght@400;500&display=swap');
        .font-display { font-family: 'Cormorant Garamond', serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        @media (prefers-reduced-motion: reduce) { *{animation:none!important;transition:none!important;} }
        .dot-leader { flex: 1; border-bottom: 1px dotted rgba(242,233,219,0.25); margin: 0 10px; height: 1px; }
      `}</style>

      {/* NAV */}
      <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#1a1511]/92 backdrop-blur border-b border-[#c99a4a]/20 py-4" : "py-7"}`}>
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <span className="font-display italic text-2xl tracking-wide">Ember &amp; Vine</span>
          <div className="hidden md:flex items-center gap-9 text-xs tracking-[0.2em] text-[#f2e9db]/60 uppercase">
            <span>{text("menu")}</span><span>{text("atmosphere")}</span><span>{text("visit")}</span>
          </div>
          <button className="font-body text-xs tracking-[0.15em] uppercase border border-[#c99a4a] text-[#c99a4a] px-5 py-2.5 hover:bg-[#c99a4a] hover:text-[#1a1511] transition-colors">
            {text("reserve")}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative h-[95svh] w-full overflow-hidden">
        <img src={HERO_IMG} alt={text("heroAlt")} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1511] via-[#1a1511]/40 to-[#1a1511]/50" />
        <div className="relative z-10 h-full max-w-6xl mx-auto px-6 flex flex-col justify-end pb-24">
          <p className="font-body text-xs tracking-[0.35em] text-[#c99a4a] mb-4 uppercase">{text("established")}</p>
          <h1 className="font-display italic font-medium leading-[0.95] text-[13vw] md:text-[6vw]">
            Ember &amp; Vine
          </h1>
          <p className="font-body text-[#f2e9db]/60 max-w-md mt-6 text-sm md:text-base">
            {text("heroDescription")}
          </p>
          <div className="flex items-center gap-5 mt-8">
            <button className="font-body text-xs tracking-[0.15em] uppercase bg-[#c99a4a] text-[#1a1511] px-6 py-3.5 hover:bg-[#e0b568] transition-colors">
              {text("reserveTable")}
            </button>
            <button className="font-body text-xs tracking-[0.15em] uppercase text-[#f2e9db]/70 hover:text-[#f2e9db] transition-colors">
              {text("viewMenu")}
            </button>
          </div>
        </div>
      </section>

      {/* FEATURED DISHES */}
      <section className="max-w-6xl mx-auto px-6 py-24 md:py-32">
        <Reveal>
          <p className="font-body text-xs tracking-[0.3em] text-[#c99a4a] mb-3 uppercase">{text("fromKitchen")}</p>
          <h2 className="font-display italic font-medium text-4xl md:text-5xl max-w-lg mb-14">
            {text("platesTitle")}
          </h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-8">
          {DISHES.map((d, i) => (
            <Reveal key={d.name} delay={i * 100}>
              <div className="group">
                <div className="overflow-hidden rounded-sm mb-5">
                  <img
                    src={d.img}
                    alt={text(d.name)}
                    className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                <h3 className="font-display italic text-2xl mb-1">{text(d.name)}</h3>
                <p className="font-body text-sm text-[#f2e9db]/50">{text(d.note)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* MENU */}
      <section className="border-y border-[#c99a4a]/15 bg-[#1f1913]">
        <div className="max-w-3xl mx-auto px-6 py-24 md:py-32">
          <Reveal>
            <p className="font-body text-xs tracking-[0.3em] text-[#c99a4a] mb-3 uppercase text-center">{text("shortList")}</p>
            <h2 className="font-display italic font-medium text-4xl md:text-5xl text-center mb-14">{text("menuTitle")}</h2>
          </Reveal>
          <div className="space-y-14">
            {MENU.map((group, gi) => (
              <Reveal key={group.section} delay={gi * 90}>
                <div>
                  <h3 className="font-display italic text-xl text-[#c99a4a] mb-5 text-center">{text(group.section)}</h3>
                  <ul className="space-y-4">
                    {group.items.map((item) => (
                      <li key={item.name} className="flex items-baseline font-body text-[15px]">
                        <span>{text(item.name)}</span>
                        <span className="dot-leader" />
                        <span className="text-[#f2e9db]/60">{item.price}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT / ATMOSPHERE */}
      <section className="max-w-6xl mx-auto px-6 py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">
        <Reveal className="overflow-hidden rounded-sm">
          <img src={ATMOSPHERE_IMG} alt={text("roomAlt")} className="w-full h-[50vh] object-cover" />
        </Reveal>
        <Reveal delay={100}>
          <p className="font-body text-xs tracking-[0.3em] text-[#c99a4a] mb-3 uppercase">{text("room")}</p>
          <h2 className="font-display italic font-medium text-4xl md:text-5xl mb-6">
            {text("roomTitle")}
          </h2>
          <p className="font-body text-[#f2e9db]/60 leading-relaxed mb-4">
            {text("roomDescription")}
          </p>
          <p className="font-body text-[#f2e9db]/60 leading-relaxed">
            {text("seasonDescription")}
          </p>
        </Reveal>
      </section>

      {/* LOCATION + HOURS */}
      <section className="border-t border-[#c99a4a]/15">
        <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12">
          <Reveal>
            <p className="font-body text-xs tracking-[0.3em] text-[#c99a4a] mb-3 uppercase">{text("findUs")}</p>
            <p className="font-display italic text-2xl mb-2">214 Elm Street</p>
            <p className="font-body text-[#f2e9db]/50 text-sm">{text("district")}</p>
          </Reveal>
          <Reveal delay={80}>
            <p className="font-body text-xs tracking-[0.3em] text-[#c99a4a] mb-3 uppercase">{text("hours")}</p>
            <div className="font-body text-sm text-[#f2e9db]/70 space-y-1.5">
              <div className="flex justify-between max-w-xs"><span>{text("tueThu")}</span><span>5:30pm – 10pm</span></div>
              <div className="flex justify-between max-w-xs"><span>{text("friSat")}</span><span>5:30pm – 11pm</span></div>
              <div className="flex justify-between max-w-xs"><span>{text("sunMon")}</span><span>{text("closed")}</span></div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative border-t border-[#c99a4a]/15 py-28 md:py-36 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(circle at 50% 100%, #c99a4a33, transparent 60%)" }} />
        <div className="relative max-w-2xl mx-auto px-6">
          <Reveal>
            <h2 className="font-display italic font-medium text-4xl md:text-5xl mb-6">
              {text("finalTitle")}
            </h2>
            <p className="font-body text-[#f2e9db]/50 mb-9">
              {text("finalDescription")}
            </p>
            <button className="font-body text-xs tracking-[0.15em] uppercase bg-[#c99a4a] text-[#1a1511] px-8 py-4 hover:bg-[#e0b568] transition-colors">
              {text("reserveTable")}
            </button>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-[#c99a4a]/15 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 font-body text-xs text-[#f2e9db]/30">
          <span>{text("footer")}</span>
          <span>Design demo 02 / 08</span>
        </div>
      </footer>
    </div>
  );
}

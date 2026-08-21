import { useState, useEffect, useRef } from "react";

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
  { img: DISH_1, name: "Seared Scallop, Brown Butter", note: "Cauliflower purée, brown butter, crisp sage" },
  { img: DISH_2, name: "Slow Braised Short Rib", note: "Root vegetables, red wine jus, roasted marrow" },
  { img: DISH_3, name: "Dark Chocolate Torte", note: "Espresso crémeux, candied orange, sea salt" },
];

const MENU = [
  { section: "To Start", items: [
    { name: "Burrata, heirloom tomato", price: "16" },
    { name: "Charred octopus, white beans", price: "22" },
    { name: "Wild mushroom tart", price: "18" },
  ]},
  { section: "Mains", items: [
    { name: "Seared scallop, brown butter", price: "34" },
    { name: "Slow braised short rib", price: "38" },
    { name: "Roasted half chicken, jus", price: "29" },
  ]},
  { section: "To Finish", items: [
    { name: "Dark chocolate torte", price: "13" },
    { name: "Olive oil cake, citrus", price: "12" },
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
            <span>Menu</span>
            <span>Atmosphere</span>
            <span>Visit</span>
          </div>
          <button className="font-body text-xs tracking-[0.15em] uppercase border border-[#c99a4a] text-[#c99a4a] px-5 py-2.5 hover:bg-[#c99a4a] hover:text-[#1a1511] transition-colors">
            Reserve
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative h-[95svh] w-full overflow-hidden">
        <img src={HERO_IMG} alt="Warm, dimly lit dining table with lamp glow" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1511] via-[#1a1511]/40 to-[#1a1511]/50" />
        <div className="relative z-10 h-full max-w-6xl mx-auto px-6 flex flex-col justify-end pb-24">
          <p className="font-body text-xs tracking-[0.35em] text-[#c99a4a] mb-4 uppercase">Est. in a quiet corner of the city</p>
          <h1 className="font-display italic font-medium leading-[0.95] text-[13vw] md:text-[6vw]">
            Ember &amp; Vine
          </h1>
          <p className="font-body text-[#f2e9db]/60 max-w-md mt-6 text-sm md:text-base">
            Seasonal plates, slow fires, and a wine list worth lingering over.
          </p>
          <div className="flex items-center gap-5 mt-8">
            <button className="font-body text-xs tracking-[0.15em] uppercase bg-[#c99a4a] text-[#1a1511] px-6 py-3.5 hover:bg-[#e0b568] transition-colors">
              Reserve a table
            </button>
            <button className="font-body text-xs tracking-[0.15em] uppercase text-[#f2e9db]/70 hover:text-[#f2e9db] transition-colors">
              View menu
            </button>
          </div>
        </div>
      </section>

      {/* FEATURED DISHES */}
      <section className="max-w-6xl mx-auto px-6 py-24 md:py-32">
        <Reveal>
          <p className="font-body text-xs tracking-[0.3em] text-[#c99a4a] mb-3 uppercase">From the kitchen</p>
          <h2 className="font-display italic font-medium text-4xl md:text-5xl max-w-lg mb-14">
            A few of tonight's plates.
          </h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-8">
          {DISHES.map((d, i) => (
            <Reveal key={d.name} delay={i * 100}>
              <div className="group">
                <div className="overflow-hidden rounded-sm mb-5">
                  <img
                    src={d.img}
                    alt={d.name}
                    className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                <h3 className="font-display italic text-2xl mb-1">{d.name}</h3>
                <p className="font-body text-sm text-[#f2e9db]/50">{d.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* MENU */}
      <section className="border-y border-[#c99a4a]/15 bg-[#1f1913]">
        <div className="max-w-3xl mx-auto px-6 py-24 md:py-32">
          <Reveal>
            <p className="font-body text-xs tracking-[0.3em] text-[#c99a4a] mb-3 uppercase text-center">The short list</p>
            <h2 className="font-display italic font-medium text-4xl md:text-5xl text-center mb-14">A taste of the menu</h2>
          </Reveal>
          <div className="space-y-14">
            {MENU.map((group, gi) => (
              <Reveal key={group.section} delay={gi * 90}>
                <div>
                  <h3 className="font-display italic text-xl text-[#c99a4a] mb-5 text-center">{group.section}</h3>
                  <ul className="space-y-4">
                    {group.items.map((item) => (
                      <li key={item.name} className="flex items-baseline font-body text-[15px]">
                        <span>{item.name}</span>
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
          <img src={ATMOSPHERE_IMG} alt="Warm bar interior with rows of bottles" className="w-full h-[50vh] object-cover" />
        </Reveal>
        <Reveal delay={100}>
          <p className="font-body text-xs tracking-[0.3em] text-[#c99a4a] mb-3 uppercase">The room</p>
          <h2 className="font-display italic font-medium text-4xl md:text-5xl mb-6">
            Low light, slow nights.
          </h2>
          <p className="font-body text-[#f2e9db]/60 leading-relaxed mb-4">
            Eighteen tables, a copper-topped bar, and a kitchen you can watch work. We keep the
            room warm and the pace unhurried — this is a place for a long dinner, not a quick one.
          </p>
          <p className="font-body text-[#f2e9db]/60 leading-relaxed">
            The menu shifts with the season and the market. What's listed tonight may not be here
            next month, and that's exactly the point.
          </p>
        </Reveal>
      </section>

      {/* LOCATION + HOURS */}
      <section className="border-t border-[#c99a4a]/15">
        <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12">
          <Reveal>
            <p className="font-body text-xs tracking-[0.3em] text-[#c99a4a] mb-3 uppercase">Find us</p>
            <p className="font-display italic text-2xl mb-2">214 Elm Street</p>
            <p className="font-body text-[#f2e9db]/50 text-sm">Riverside District, open nightly</p>
          </Reveal>
          <Reveal delay={80}>
            <p className="font-body text-xs tracking-[0.3em] text-[#c99a4a] mb-3 uppercase">Hours</p>
            <div className="font-body text-sm text-[#f2e9db]/70 space-y-1.5">
              <div className="flex justify-between max-w-xs"><span>Tue – Thu</span><span>5:30pm – 10pm</span></div>
              <div className="flex justify-between max-w-xs"><span>Fri – Sat</span><span>5:30pm – 11pm</span></div>
              <div className="flex justify-between max-w-xs"><span>Sun – Mon</span><span>Closed</span></div>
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
              Save your table for tonight.
            </h2>
            <p className="font-body text-[#f2e9db]/50 mb-9">
              A design demo built to show what a warm, atmospheric restaurant site can feel like.
            </p>
            <button className="font-body text-xs tracking-[0.15em] uppercase bg-[#c99a4a] text-[#1a1511] px-8 py-4 hover:bg-[#e0b568] transition-colors">
              Reserve a table
            </button>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-[#c99a4a]/15 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 font-body text-xs text-[#f2e9db]/30">
          <span>Ember &amp; Vine — concept demo restaurant.</span>
          <span>Design demo 02 / 08</span>
        </div>
      </footer>
    </div>
  );
}

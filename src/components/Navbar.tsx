import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Button from "./Button";
import { SITE_NAME } from "../lib/site";

const links = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "Demos", href: "#demos" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "glass border-b border-border" : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="container-px max-w-7xl mx-auto flex items-center justify-between h-16 sm:h-[72px]">
        <a href="#home" className="group flex items-center gap-3 font-display text-lg font-semibold tracking-tight">
          <span className="h-2 w-2 rounded-full bg-accent transition-transform duration-300 group-hover:scale-150" />
          {SITE_NAME}
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted transition-colors hover:text-text-primary"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button href="#contact" variant="secondary" showArrow>
            Let's Talk
          </Button>
        </div>

        <button
          ref={menuButtonRef}
          className="md:hidden p-2 text-text-primary"
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden glass border-t border-border">
          <ul className="flex flex-col container-px py-4 gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-text-secondary hover:text-text-primary text-base"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <Button href="#contact" variant="primary" showArrow className="w-full">
                Let's Talk
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

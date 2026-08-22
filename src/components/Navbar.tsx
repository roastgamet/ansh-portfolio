import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Button from "./Button";
import { SITE_NAME } from "../lib/site";
import { currencies, getCurrencyLabel, languages, useLocalization } from "../i18n";

export default function Navbar() {
  const { language, currency, setLanguage, setCurrency, t } = useLocalization();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [localeOpen, setLocaleOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const localizedLinks = [
    { label: t("navHome"), href: "#home" },
    { label: t("navWork"), href: "#work" },
    { label: t("navDemos"), href: "#demos" },
    { label: t("navServices"), href: "#services" },
    { label: t("navAbout"), href: "#about" },
    { label: t("navFaq"), href: "#faq" },
  ];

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
          {localizedLinks.map((l) => (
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
            {t("navTalk")}
          </Button>
        </div>

        <div className="relative block">
          <button
            type="button"
            onClick={() => setLocaleOpen((value) => !value)}
            aria-expanded={localeOpen}
            aria-label={t("changeLanguageCurrency")}
            className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted transition-colors hover:text-text-primary"
          >
            <span>{languages.find((item) => item.code === language)?.short}</span>
            <span className="text-accent">{getCurrencyLabel(currency)}</span>
          </button>
          {localeOpen && (
            <div className="absolute right-0 top-8 z-50 grid w-64 gap-4 rounded-md border border-border bg-elevated p-4 shadow-card">
              <div>
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">{t("language")}</p>
                <div className="grid grid-cols-2 gap-1">
                  {languages.map((item) => (
                    <button key={item.code} type="button" onClick={() => setLanguage(item.code)} className={`rounded px-2 py-1.5 text-left text-xs transition-colors hover:bg-accent/10 ${language === item.code ? "text-accent" : "text-text-secondary"}`}>
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">{t("currency")}</p>
                <div className="grid grid-cols-2 gap-1">
                  {currencies.map((item) => (
                    <button key={item.code} type="button" onClick={() => setCurrency(item.code)} className={`rounded px-2 py-1.5 text-left text-xs transition-colors hover:bg-accent/10 ${currency === item.code ? "text-accent" : "text-text-secondary"}`}>
                      {item.symbol} {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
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
            {localizedLinks.map((l) => (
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
                {t("navTalk")}
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

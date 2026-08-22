import { SITE_NAME } from "../lib/site";
import { useLocalization } from "../i18n";

export default function Footer() {
  const { t } = useLocalization();
  const localizedLinks = [
    { label: t("navWork"), href: "#work" },
    { label: t("navServices"), href: "#services" },
    { label: t("navAbout"), href: "#about" },
    { label: t("navContact"), href: "#contact" },
  ];
  return (
    <footer className="border-t border-border">
      <div className="container-px max-w-7xl mx-auto py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center sm:items-start gap-1">
          <span className="font-display font-semibold">{SITE_NAME}</span>
          <span className="text-text-muted text-sm">
            {t("footerDescription")}
          </span>
        </div>

        <ul className="flex gap-6">
          {localizedLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-text-secondary hover:text-text-primary transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <span className="text-text-muted text-sm">© 2026 {SITE_NAME}</span>
      </div>
    </footer>
  );
}

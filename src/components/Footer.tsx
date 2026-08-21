import { SITE_NAME } from "../lib/site";

const links = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container-px max-w-7xl mx-auto py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center sm:items-start gap-1">
          <span className="font-display font-semibold">{SITE_NAME}</span>
          <span className="text-text-muted text-sm">
            Designing and building websites.
          </span>
        </div>

        <ul className="flex gap-6">
          {links.map((l) => (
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

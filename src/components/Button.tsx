import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  showArrow?: boolean;
  className?: string;
  disabled?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  href,
  onClick,
  type = "button",
  showArrow = false,
  className = "",
  disabled = false,
}: ButtonProps) {
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-md px-6 py-3.5 font-medium text-[15px] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-50 disabled:cursor-not-allowed";

  const variants: Record<string, string> = {
    primary:
      "bg-accent text-white hover:bg-accent-hover hover:shadow-glow active:scale-[0.98]",
    secondary:
      "bg-elevated text-text-primary border border-border hover:border-accent/50 hover:bg-elevated/80 active:scale-[0.98]",
    ghost:
      "text-text-secondary hover:text-text-primary",
  };

  const classes = `${base} ${variants[variant]} ${className}`;
  const content = (
    <>
      {children}
      {showArrow && (
        <ArrowRight
          size={16}
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {content}
    </button>
  );
}

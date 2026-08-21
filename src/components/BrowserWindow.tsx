import type { ReactNode } from "react";

interface BrowserWindowProps {
  url?: string;
  children: ReactNode;
  className?: string;
}

/**
 * Signature visual element: a browser-chrome frame wrapping a small
 * CSS-drawn website layout. Used across Hero, Work, and Demo Websites
 * so every "preview" is real rendered UI, not a placeholder image.
 */
export default function BrowserWindow({ url = "yoursite.com", children, className = "" }: BrowserWindowProps) {
  return (
    <div
      className={`rounded-lg border border-border bg-elevated shadow-card overflow-hidden ${className}`}
    >
      <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-surface">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
        </div>
        <div className="flex-1 flex items-center justify-center">
          <div className="font-mono text-[11px] text-text-muted bg-bg/60 rounded px-3 py-1 truncate max-w-[220px]">
            {url}
          </div>
        </div>
      </div>
      <div className="relative overflow-hidden">{children}</div>
    </div>
  );
}

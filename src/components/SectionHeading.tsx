interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-4 max-w-2xl ${alignment}`}>
      {eyebrow && (
        <span className="font-mono text-xs tracking-widest uppercase text-accent">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-text-primary tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="text-text-secondary text-base sm:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

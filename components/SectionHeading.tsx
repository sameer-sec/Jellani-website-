export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`reveal max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      <div
        className={`mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-lime ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className="h-px w-8 bg-lime" />
        {eyebrow}
      </div>
      <h2 className="font-display text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-balance leading-relaxed text-ink-muted">
          {description}
        </p>
      )}
    </div>
  );
}

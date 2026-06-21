import { projects } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="projects" className="relative border-b border-line py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Sheet No. 006 — Projects"
          title="A portfolio measured in cities, not pages."
          description="A cross-section of the developments, regulatory frameworks, and landmarks delivered over 29 years."
        />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <div
              key={p.code}
              className="reveal group relative overflow-hidden rounded-2xl border border-line bg-panel p-7 transition-all duration-300 hover:border-lime/50"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="blueprint-grid-fine pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-40" />
              <div className="relative flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                  {p.code}
                </span>
                <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.15em] text-lime">
                  {p.category}
                </span>
              </div>
              <h3 className="font-display relative mt-5 text-xl font-semibold text-ink">
                {p.title}
              </h3>
              <p className="relative mt-2 text-sm leading-relaxed text-ink-muted">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

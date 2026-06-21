import { timeline } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Timeline() {
  return (
    <section id="experience" className="relative border-b border-line py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Sheet No. 004 — Experience"
          title="Career timeline."
          description="Seven postings, each one a building block in a tri-discipline practice."
        />

        <div className="relative mt-16">
          <div className="absolute left-[27px] top-2 bottom-2 hidden w-px bg-line sm:block" />

          <ol className="space-y-10">
            {timeline.map((entry, i) => (
              <li
                key={entry.coord}
                className="reveal relative grid gap-4 sm:grid-cols-[56px_1fr] sm:gap-8"
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <div className="hidden sm:flex sm:justify-center">
                  <div className="z-10 flex h-14 w-14 items-center justify-center rounded-full border border-line bg-panel font-mono text-[10px] text-lime">
                    {entry.coord.split(" ")[1]}
                  </div>
                </div>

                <div className="rounded-2xl border border-line bg-panel p-6 transition-colors hover:border-lime/40 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-ink">
                      {entry.role}
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-lime">
                      {entry.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-ink-muted">
                    {entry.org}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {entry.points.map((p) => (
                      <li
                        key={p}
                        className="flex gap-3 text-sm leading-relaxed text-ink-muted"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-lime" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

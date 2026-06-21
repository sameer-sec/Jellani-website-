import { testimonials } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Testimonials() {
  return (
    <section className="relative border-b border-line bg-panel py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Sheet No. 007 — Endorsements"
          title="What colleagues and clients say."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure
              key={t.name}
              className="reveal flex flex-col rounded-2xl border border-line bg-elevated p-7"
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <span className="font-display text-3xl leading-none text-lime">
                &ldquo;
              </span>
              <blockquote className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-line pt-4">
                <div className="text-sm font-semibold text-ink">{t.name}</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-faint">
                  {t.org}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

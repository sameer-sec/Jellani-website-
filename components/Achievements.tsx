import { achievements } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Counter from "./Counter";

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="relative border-b border-line bg-panel py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Sheet No. 005 — Achievements"
          title="Recognition that came from results."
          align="center"
          description="Commendations from GHQ, Corps Command, and the institutions whose plans still carry his name."
        />

        <div className="reveal mt-14 grid grid-cols-2 gap-6 border-y border-line py-10 sm:grid-cols-4">
          <Stat value={800} prefix="PKR " suffix="M" label="Revenue Generated" />
          <Stat value={8} label="Major Awards & Citations" />
          <Stat value={4} label="DHA Authorities Served" />
          <Stat value={29} suffix="+" label="Years of Practice" />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((a, i) => (
            <div
              key={a.code}
              className="reveal group rounded-2xl border border-line bg-elevated p-6 transition-all duration-300 hover:-translate-y-1 hover:border-lime/50"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-lime">
                {a.code}
              </div>
              <h3 className="font-display mt-3 text-base font-semibold leading-snug text-ink">
                {a.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {a.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stat({
  value,
  prefix,
  suffix,
  label,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}) {
  return (
    <div className="text-center">
      <div className="font-display text-3xl font-semibold text-lime sm:text-4xl">
        <Counter value={value} prefix={prefix} suffix={suffix} />
      </div>
      <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.15em] text-ink-muted">
        {label}
      </div>
    </div>
  );
}

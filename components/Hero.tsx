import { heroStats, profile } from "@/lib/data";
import Counter from "./Counter";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-line pt-32 pb-20 lg:pt-40 lg:pb-28"
    >
      <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_75%)]" />

      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:items-center">
        <div className="reveal">
          <div className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-lime">
            <span className="h-px w-8 bg-lime" />
            Sheet&nbsp;No.&nbsp;001 — Founder&nbsp;Profile
          </div>

          <h1 className="font-display text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            29+ Years Shaping Cities, Communities{" "}
            <span className="text-lime">&amp; Urban Development</span>
          </h1>

          <p className="mt-6 max-w-xl text-balance text-base leading-relaxed text-ink-muted sm:text-lg">
            Chief Town Planner, Architect &amp; Building Control Expert with
            leadership experience across GHQ, DHA Lahore, DHA Islamabad, DHA
            Karachi, DHA Peshawar, Bahria Town and major development
            authorities.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-lime px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.08em] text-black transition-transform hover:scale-[1.03]"
            >
              Book a Consultation
            </a>
            <a
              href={`https://wa.me/${profile.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.08em] text-ink transition-colors hover:border-lime hover:text-lime"
            >
              Chat on WhatsApp
            </a>
          </div>

          <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-10 sm:grid-cols-4">
            {heroStats.map((s) => (
              <div key={s.label}>
                <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-faint">
                  {s.label}
                </dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-ink sm:text-3xl">
                  <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="reveal [animation-delay:150ms]">
          <SitePlanArt />
        </div>
      </div>
    </section>
  );
}

function SitePlanArt() {
  return (
    <div className="crop-marks relative mx-auto aspect-square w-full max-w-md rounded-2xl border border-line bg-panel p-6">
      <div className="absolute inset-0 rounded-2xl blueprint-grid-fine opacity-50" />
      <svg
        viewBox="0 0 360 360"
        className="relative h-full w-full"
        aria-hidden="true"
      >
        <g fill="none" stroke="var(--lime)" strokeWidth="1" opacity="0.85">
          <rect x="30" y="30" width="120" height="90" />
          <rect x="170" y="30" width="160" height="60" />
          <rect x="30" y="140" width="80" height="70" />
          <rect x="130" y="140" width="200" height="120" />
          <rect x="30" y="230" width="80" height="100" />
        </g>
        <g stroke="var(--line)" strokeWidth="1">
          <line x1="0" y1="120" x2="360" y2="120" />
          <line x1="0" y1="230" x2="360" y2="230" />
          <line x1="120" y1="0" x2="120" y2="360" />
        </g>
        <g fill="var(--lime)">
          <circle cx="90" cy="75" r="3" />
          <circle cx="250" cy="60" r="3" />
          <circle cx="230" cy="200" r="3" />
          <circle cx="70" cy="280" r="3" />
        </g>
        <g
          fontFamily="var(--font-mono)"
          fontSize="9"
          fill="var(--ink-muted)"
          letterSpacing="1"
        >
          <text x="34" y="24">
            PLOT A.01
          </text>
          <text x="174" y="24">
            PLOT A.02
          </text>
          <text x="34" y="135">
            PLOT B.01
          </text>
          <text x="134" y="135">
            COMMUNITY BLOCK
          </text>
          <text x="34" y="225">
            PLOT B.02
          </text>
        </g>
        <g stroke="var(--ink-faint)" strokeWidth="0.75">
          <line x1="20" y1="345" x2="80" y2="345" />
          <line x1="20" y1="341" x2="20" y2="349" />
          <line x1="80" y1="341" x2="80" y2="349" />
        </g>
        <text
          x="20"
          y="358"
          fontFamily="var(--font-mono)"
          fontSize="8"
          fill="var(--ink-faint)"
        >
          SCALE 1 : 2500
        </text>
        <text
          x="240"
          y="358"
          fontFamily="var(--font-mono)"
          fontSize="8"
          fill="var(--ink-faint)"
        >
          N ↑
        </text>
      </svg>
      <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-ink-faint">
        <span>Rev. 29 / Master Plan</span>
        <span className="text-lime">Approved</span>
      </div>
    </div>
  );
}

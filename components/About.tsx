import { competencies } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="relative border-b border-line py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Sheet No. 002 — About"
            title="Tri-discipline expertise, built over three decades."
            description="A career spent at the intersection of policy, design, and execution — across Pakistan's most prestigious military and civilian housing developments."
          />

          <div className="reveal space-y-6 [animation-delay:120ms]">
            <p className="leading-relaxed text-ink-muted">
              Muhammad Anwar Jellani is a senior Town Planning and
              Architecture professional with 29 years of distinguished
              service across GHQ, four DHA authorities, Bahria Town, and
              government development agencies. He holds rare tri-discipline
              expertise spanning Town Planning, Building Control, and
              Architecture — a combination that allows him to take a
              development from policy and regulation through to design and
              on-ground delivery.
            </p>
            <p className="leading-relaxed text-ink-muted">
              His track record includes strategic master planning, urban
              renewal that generated roughly PKR 800 million in revenue for
              DHA Lahore, regulatory frameworks still in force at DHA
              Islamabad today, and award-winning architectural design for
              public landmarks and institutional campuses. He has presented
              regulatory work directly to the Vice Chief of Army Staff, and
              his design concepts have been commended at GHQ and Corps
              Command level.
            </p>
            <p className="leading-relaxed text-ink-muted">
              Mr. Jellani is available for senior consulting engagements in
              Town Planning, Urban Development, and Architectural
              Consultancy, bringing institutional rigour and design judgment
              to every brief.
            </p>

            <div className="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-2">
              {competencies.map((c) => (
                <div
                  key={c}
                  className="flex items-start gap-3 rounded-xl border border-line bg-panel px-4 py-3"
                >
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                  <span className="text-sm text-ink">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

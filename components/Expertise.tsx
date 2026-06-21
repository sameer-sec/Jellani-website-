"use client";

import type { ReactElement } from "react";
import { expertise } from "@/lib/data";
import SectionHeading from "./SectionHeading";

const icons: Record<string, ReactElement> = {
  "EX.01": (
    <path d="M4 28V12l12-7 12 7v16M4 28h24M10 28v-9h12v9" />
  ),
  "EX.02": (
    <path d="M6 28V16l6-4 6 4v12M18 28V10l6-4 6 4v18M6 28h24" />
  ),
  "EX.03": (
    <path d="M16 4l11 5v8c0 7-4.7 11.7-11 13-6.3-1.3-11-6-11-13V9l11-5z M16 12v9M11 16.5h10" />
  ),
  "EX.04": (
    <path d="M6 26l8-16 6 10 4-6 6 12H6z M6 8h6M6 12h4" />
  ),
  "EX.05": (
    <path d="M4 16l12-12 12 12M8 14v14h16V14M14 28v-8h4v8" />
  ),
  "EX.06": (
    <path d="M5 28V13l9-6 9 6v15M5 28h18M9 28v-7h6v7M20 18h3M20 22h3" />
  ),
  "EX.07": (
    <path d="M16 5l3 6 6.5 1-4.7 4.6L22 23l-6-3.4L10 23l1.2-6.4L6.5 12l6.5-1z" />
  ),
  "EX.08": (
    <path d="M16 4a12 12 0 1 0 8.5 20.5M24 4v8h-8" />
  ),
};

export default function Expertise() {
  return (
    <section
      id="expertise"
      className="relative border-b border-line bg-panel py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Sheet No. 003 — Expertise"
          title="Eight disciplines, one continuous practice."
          align="center"
          description="From the first regulatory clause to the last plot boundary on a master plan."
        />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {expertise.map((item, i) => (
            <div
              key={item.code}
              className="reveal group relative overflow-hidden rounded-2xl border border-line bg-elevated p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-lime/50"
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-lime/0 blur-2xl transition-all duration-500 group-hover:bg-lime/20" />

              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                {item.code}
              </div>

              <div className="relative mt-4 flex h-14 w-14 items-center justify-center rounded-xl border border-line bg-base transition-all duration-300 [transform-style:preserve-3d] group-hover:-rotate-3 group-hover:scale-105 group-hover:border-lime/60 group-hover:shadow-[0_8px_24px_-6px_var(--lime-glow)]">
                <svg
                  viewBox="0 0 32 32"
                  className="h-7 w-7 stroke-lime fill-none"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {icons[item.code]}
                </svg>
              </div>

              <h3 className="font-display mt-5 text-lg font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

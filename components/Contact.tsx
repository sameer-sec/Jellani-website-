"use client";

import { useState } from "react";
import { profile } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [form, setForm] = useState({ name: "", email: "", project: "" });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Consultation Request — ${form.name || "New Enquiry"}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nProject details:\n${form.project}`
    );
    window.location.href = `mailto:contact@anwarjellani.com?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_bottom,black_5%,transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Sheet No. 008 — Contact"
          title="Let's discuss your project."
          description="Available for senior roles and consulting engagements in Town Planning, Urban Development, and Architectural Consultancy."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="reveal space-y-6">
            <div className="crop-marks rounded-2xl border border-line bg-panel p-7">
              <h3 className="font-display text-xl font-semibold text-ink">
                {profile.name}
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                Chief Town Planner | Architect | Building Control Expert
              </p>

              <div className="mt-6 space-y-4 font-mono text-sm">
                <div className="flex items-center justify-between border-t border-line pt-4">
                  <span className="text-ink-faint">Phone</span>
                  <span className="text-ink">{profile.phone}</span>
                </div>
                <div className="flex items-center justify-between border-t border-line pt-4">
                  <span className="text-ink-faint">Location</span>
                  <span className="text-ink">{profile.location}</span>
                </div>
                <div className="flex items-center justify-between border-t border-line pt-4">
                  <span className="text-ink-faint">Experience</span>
                  <span className="text-ink">{profile.yearsExperience}+ Years</span>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <a
                  href={`tel:${profile.phoneHref}`}
                  className="rounded-full bg-lime px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.08em] text-black transition-transform hover:scale-[1.03]"
                >
                  Call Now
                </a>
                <a
                  href={`https://wa.me/${profile.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.08em] text-ink transition-colors hover:border-lime hover:text-lime"
                >
                  WhatsApp
                </a>
                <a
                  href="mailto:contact@anwarjellani.com"
                  className="rounded-full border border-line px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.08em] text-ink transition-colors hover:border-lime hover:text-lime"
                >
                  Email
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-panel p-7">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-lime">
                Trusted Across
              </div>
              <ul className="mt-4 space-y-2 text-sm text-ink-muted">
                <li>GHQ Rawalpindi — Army Housing Directorate</li>
                <li>DHA Lahore, Islamabad, Karachi &amp; Peshawar</li>
                <li>Bahria Town, Islamabad</li>
                <li>D.G. Khan Development Authority</li>
              </ul>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="reveal rounded-2xl border border-line bg-panel p-7 sm:p-9 [animation-delay:120ms]"
          >
            <h3 className="font-display text-xl font-semibold text-ink">
              Request a consultation
            </h3>
            <p className="mt-1 text-sm text-ink-muted">
              Share a few details and we&apos;ll get back to you to schedule a call.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="Full name">
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full rounded-lg border border-line bg-base px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-lime focus:outline-none"
                />
              </Field>
              <Field label="Email">
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  className="w-full rounded-lg border border-line bg-base px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-lime focus:outline-none"
                />
              </Field>
            </div>

            <div className="mt-5">
              <Field label="Project details">
                <textarea
                  required
                  rows={5}
                  value={form.project}
                  onChange={(e) => setForm({ ...form, project: e.target.value })}
                  placeholder="Tell us about the development, location, and scope..."
                  className="w-full resize-none rounded-lg border border-line bg-base px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-lime focus:outline-none"
                />
              </Field>
            </div>

            <button
              type="submit"
              className="mt-7 w-full rounded-full bg-lime py-3.5 text-sm font-semibold uppercase tracking-[0.08em] text-black transition-transform hover:scale-[1.01] sm:w-auto sm:px-10"
            >
              {status === "sent" ? "Opening email…" : "Send Request"}
            </button>
            {status === "sent" && (
              <p className="mt-3 text-xs text-ink-muted">
                Your email client should now be open with the details
                pre-filled — send it across and we&apos;ll be in touch shortly.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.15em] text-ink-faint">
        {label}
      </span>
      {children}
    </label>
  );
}

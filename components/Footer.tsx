import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-base py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-6 text-center lg:px-10">
        <div className="font-display text-lg font-semibold text-ink">
          {profile.name}
        </div>
        <p className="max-w-xl text-xs leading-relaxed text-ink-faint">
          Chief Town Planner, Architect &amp; Building Control Expert ·
          {" "}
          {profile.yearsExperience}+ years across GHQ, DHA, and Bahria Town
          developments · {profile.location}
        </p>
        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

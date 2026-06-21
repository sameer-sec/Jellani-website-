# Muhammad Anwar Jellani — Consultancy Website

A premium, dark-themed Next.js 15 + Tailwind CSS site for Muhammad Anwar Jellani
(Chief Town Planner, Architect & Building Control Expert), built from his CV.

## What's inside

- **Hero** with animated counters and a blueprint-style "site plan" illustration
- **About** — biography + core competencies, generated from the CV
- **Expertise** — 8 service cards (Master Planning, Building Control, etc.)
- **Projects** — portfolio grid pulled from named developments in the CV
- **Achievements** — award/recognition cards + animated stat counters
- **Experience** — full career timeline (all 7 postings from the CV)
- **Testimonials** — placeholder professional endorsements (replace with real quotes when available)
- **Contact** — consultation form (opens a pre-filled email) + Call / WhatsApp / Email buttons
- Floating WhatsApp button (glowing, opens a pre-filled chat)
- Sticky mobile "Book a Consultation" bar
- Full SEO: meta tags, Open Graph image, Twitter card, JSON-LD ProfessionalService schema, robots.ts, sitemap.ts

Design tokens: dark base #0A0A0A, lime accent #D9FF00, Space Grotesk (display),
Inter (body), JetBrains Mono (labels/coordinates) — all loaded via Google Fonts CSS import.

## Running locally

    npm install
    npm run dev

Visit http://localhost:3000

## Building for production

    npm run build
    npm start

## Before you go live — things to personalize

1. Domain — replace https://www.anwarjellani.com in app/layout.tsx, app/robots.ts, and app/sitemap.ts with the real domain.
2. Email — the contact form opens the visitor's email client addressed to contact@anwarjellani.com (see components/Contact.tsx). Replace with the real inbox, or wire the form to an email service (Resend, SendGrid, etc.) for a proper backend submission.
3. WhatsApp number — already set to +92 321 500 7175 in lib/data.ts (profile.whatsappNumber). Update there if it changes.
4. Testimonials — lib/data.ts -> testimonials are realistic placeholders. Swap in real client/colleague quotes when available.
5. OG image — public/og-image.png is a generated placeholder matching the brand. Swap in a real photo-based social card if available.
6. Photo — there's no headshot in the source CV, so the hero uses an abstract blueprint illustration instead of a portrait. Add an <Image> in components/Hero.tsx if a professional photo becomes available.

## Deploying

Standard Next.js app — deploys cleanly to Vercel, Netlify, or any Node hosting.
For Vercel: push to a GitHub repo and import it at vercel.com, no extra config needed.

## Project structure

    app/            Routes, layout, metadata, SEO files
    components/     All page sections (Hero, About, Expertise, Timeline, etc.)
    lib/data.ts     All CV-derived content in one place — edit this to update copy

# levelUp — hrlevel-up.com

Static home for levelUp, a tech recruiting agency: "Tech recruiting for the AI era". Owner: Mariano Obligado (always "Mariano" in copy, never "Obli").

## Stack

- Plain HTML + CSS, no build step, no dependencies. Inline styles plus a short `<style>` block per page.
- `index.html` = English (main). `es/index.html` = Spanish. The header selector "EN · ES" links them (`es/` and `../`).
- All paths are relative, so the site works at a domain root or in a subfolder.
- Preview: `python3 -m http.server 8000`.
- Deploy target: GitHub Pages, custom domain hrlevel-up.com.

## Source of truth for the look

Read `design/design-system.md` and `design/tokens.json` before changing anything visual. Component rules are in `design/components/`. Key rules:

- Light lavender direction. Page background `#F5F3F8` (token `bg`) — the same color as the 3D illustration backgrounds, so images blend with no visible box. Keep images on `bg`.
- `violet #3D1E6D` = brand (primary button, Pricing band, stats). `teal #156B7B` = accent on light backgrounds. `cyan #85D8E7` only on violet or ink. `brass #7A5F35` for step numbers.
- Space Grotesk for headings and numbers, Inter for everything else (Google Fonts).
- 1px `line` borders, no shadows. Rounded corners per the radius tokens.
- 3D illustrations only in: hero, the three How it works steps, the closing CTA. Everything else stays flat.
- Every text/background pair must pass 4.5:1.

## Copy rules

- English first; Spanish uses voseo ("Pagás cuando empieza", "Agendá una llamada").
- Hook: "Pay when they start." Never publish percentages.
- "Recruiter-led, AI-powered." No geographic anchoring (no "LatAm → US", no time-zone pitch).
- Real numbers only: 15 years recruiting tech talent, 50,000 engineers in the network. Never invent metrics.
- Unknown facts stay in brackets until Mariano confirms them.
- No exclamation marks, no "best/world-class", no emoji. Buttons in sentence case; card links end with " →"; eyebrows uppercase with 1.5px tracking.
- Any copy change in one language must be mirrored in the other page.

## Pending

- `[X days]` to first shortlist, replacement guarantee terms (both pages).
- Founder photo (placeholder box in About, 4:5).
- "Book a hiring call" buttons point to `#book` — replace with the real booking link.
- Flat vector version of the logo for favicon/header (current favicon is a crop of the 3D emblem).
- Optional: regenerate step-search and step-vetting with less wear; step-hire reads more as a shield than a key/badge.

## Generating new 3D illustrations (Gemini, with the logo attached)

Fixed style: satin purple metal (#5F4C79 to #382E55), brushed brass trim (#A8875A), thin glowing cyan edge (#85D8E7), same armored plate language as the logo, clean surfaces, minimal wear, no rust, soft studio lighting from the top-left, subtle contact shadow, solid flat background #F5F3F8, single object, centered, 3/4 front view, no text. Export as WebP under ~200 KB into `img/` and use `loading="lazy"` except in the hero.

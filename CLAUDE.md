# levelUp — hrlevel-up.com

Web app for levelUp, a tech recruiting agency: "Tech recruiting for the AI era". Owner: Mariano Obligado (always "Mariano" in copy, never "Obli").

## Stack

- Next.js (App Router), TypeScript, Tailwind CSS v4. Read `AGENTS.md`: this Next.js version differs from older ones.
- `src/app/(en)` = English (main, `/`). `src/app/(es)/es` = Spanish (`/es`). The header selector "EN · ES" links them. Each has its own root layout.
- All copy lives in `src/content/en.ts` and `src/content/es.ts`, never in components. Both share the type in `types.ts`.
- Colors and radii come from the Tailwind theme in `src/app/globals.css`, which mirrors `design/tokens.json`. Change both together.
- Contact link (WhatsApp): `whatsappUrl` in `src/lib/site.ts`. Every contact button and card link uses it. Mariano replaced Calendly with it, so do not add booking links.
- Logo: `public/img/logo.svg`, traced from the PNG Mariano sent (#472682, its own color). Used in the header; the footer keeps the text wordmark.
- Client logos: files in `public/img/clients/`, list in `src/content/clients.ts`. Gray in the carousel, original color on hover.
- Blog: `/blog` and `/es/blog`. One folder per post in `src/content/blog/`: `index.ts` (date, topics, slugs, titles, excerpts, cover) plus the text in `es.md` and `en.md`; listed in `src/content/blog/index.ts` (newest first). The posts are Mariano's LinkedIn newsletter "Bitácora del Reclutador": the Spanish text is his, so do not rewrite it. Skip editions that only announce an event, a course or a product. Covers are flat SVGs in `public/img/blog/`, 1200×630. The topic filter works with CSS only; topics are defined in `types.ts` and named in `en.ts`/`es.ts`.
- About page: `/about` and `/es/about` (`aboutPage` in the content files), copied from Mariano's earlier site at his request. Team photos in `public/img/team/`.
- TalentDex: `/talentdex` and `/es/talentdex`, a guide to the roles levelUp hires that looks like a handheld device, with one page per role. The "Roles we hire" section of the home is a preview of it (`TalentDexPreview`; its roles are `previewRoles`). What both languages share (order, types, focus levels, tools, other job titles) is in `src/content/talentdex/index.ts`; the text is in `en.ts` and `es.ts` there. Role names stay in English in both. Avatars: 3D renders with a transparent background in `public/img/talentdex/`, one per role id, 640×640 WebP. Mariano asked for them to look like the chat bot: the logo's outline as a helmet around a dark face with glowing cyan eyes, plus the hair and the object of each role. It must not use Pokémon names, characters or graphics.
- AI consulting: `/consulting` and `/es/consultoria`, plus one page per program. Text in `src/content/consulting/`, copied from Mariano's academy site at his request. The "AI for HR teams" card on the home links here.
- Chat: `src/components/chat-widget.tsx` (floating button), `src/app/api/chat/route.ts` (Claude API), instructions in `src/lib/chat.ts`. It knows the site copy plus the answers Mariano gave for the chat, in `src/content/chat.ts`. Update those files, not the prompt. Hidden when `ANTHROPIC_API_KEY` is missing at build time.
- 3D scenes (Three.js, no React wrapper) in `src/lib/scenes/`: `visor.ts` is the visor itself, `hero-scene.ts` makes it follow the pointer in the hero, and `how-scene.ts` tells "How it works" with the scroll (50,000 points, then 3, then 1). They load late, through `hero-visor.tsx` and `how-story.tsx`. The illustration and the three cards stay as the version for reduced motion, no WebGL, no JavaScript and very short screens (`story` variant in `globals.css`), so keep both versions in step.
- The 3D visor has the illustration projected on it: `visor-texture.webp` and `visor-glow.webp` come from `cta-emblem.webp`. If the illustration changes, redo those two and the outlines in `visor.ts`.
- Images are served as they are (`images.unoptimized`), so their background stays exactly `bg`.
- Supabase clients: `src/lib/supabase/server.ts` and `client.ts`. No page uses them yet. Row Level Security on every table.
- Preview: `npm run dev`. Before pushing: `npm run lint && npm run typecheck && npm run build`.
- Deploy target: Vercel, custom domain hrlevel-up.com.

## Source of truth for the look

Read `design/design-system.md` and `design/tokens.json` before changing anything visual. Component rules are in `design/components/`. Key rules:

- Light lavender direction. Page background `#F5F3F8` (token `bg`) — the same color as the 3D illustration backgrounds, so images blend with no visible box. Keep images on `bg`.
- `violet #3D1E6D` = brand (primary button, Pricing band, stats). `teal #156B7B` = accent on light backgrounds. `cyan #85D8E7` only on violet or ink. `brass #7A5F35` for step numbers.
- Space Grotesk for headings and numbers, Inter for everything else (Google Fonts).
- 1px `line` borders, no shadows. Rounded corners per the radius tokens.
- 3D illustrations only in: hero, the three How it works steps, the closing CTA, plus the chat bot (`public/img/chat-bot.webp`, chosen by Mariano) and the TalentDex avatars. Everything else stays flat.
- Every text/background pair must pass 4.5:1.

## Copy rules

- English first; Spanish uses voseo ("Pagás cuando empieza", "Escribinos por WhatsApp").
- Home headline, by Mariano: "Engineers worth the wait. Without the wait." / "Talento que vale la espera. Sin la espera."
- Pricing hook: "Pay when they start." Never publish percentages.
- "Recruiter-led, AI-powered." No geographic anchoring (no "LatAm → US", no time-zone pitch). Exception: the About page, whose text Mariano asked to copy as it was.
- Guarantee: 90 days from the start date; if the hire resigns, free replacement. It covers resignation only, so do not word it more broadly.
- First candidates presented in 3 to 5 business days.
- Real numbers only: 15 years recruiting tech talent, 50,000 engineers in the network. Never invent metrics.
- Unknown facts stay in brackets until Mariano confirms them.
- No exclamation marks, no "best/world-class", no emoji. Buttons in sentence case; card links end with " →"; eyebrows uppercase with 1.5px tracking.
- Any copy change in one language must be mirrored in the other language file.

## Pending

- Name of the client with the X and check mark logo (`[Client name]` in `src/content/clients.ts`, used as alt text).
- Favicon: still a crop of the 3D emblem; the flat mark is in `public/img/logo.svg`.
- Optional: regenerate step-search and step-vetting with less wear; step-hire reads more as a shield than a key/badge.

## Generating new 3D illustrations (Gemini, with the logo attached)

Fixed style: satin purple metal (#5F4C79 to #382E55), brushed brass trim (#A8875A), thin glowing cyan edge (#85D8E7), same armored plate language as the logo, clean surfaces, minimal wear, no rust, soft studio lighting from the top-left, subtle contact shadow, solid flat background #F5F3F8, single object, centered, 3/4 front view, no text. Export as WebP under ~200 KB into `public/img/` and use `next/image`, which lazy-loads by default (hero: `loading="eager"`).

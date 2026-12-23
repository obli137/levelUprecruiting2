# levelUp — hrlevel-up.com

Web app for levelUp, tech recruiting for the AI era. Next.js (App Router), TypeScript and Tailwind CSS, ready to deploy on Vercel and connect to Supabase.

## Run locally

Requires Node.js 22 or later.

```
npm install
npm run dev
```

Then open http://localhost:3000 (English) or http://localhost:3000/es (Spanish).

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, without building |

## Structure

```
src/app/(en)/          English home, at /
src/app/(es)/es/       Spanish home, at /es
src/app/globals.css    design tokens as Tailwind theme (mirrors design/tokens.json)
src/content/           all page copy: en.ts and es.ts, same shape (types.ts)
src/content/blog/      blog posts, one folder per post: index.ts, es.md, en.md
src/components/        page sections and shared UI
src/lib/site.ts        site URL and booking link
src/lib/supabase/      Supabase clients for the browser and the server
public/img/            3D illustrations (WebP)
design/                design system: tokens, brand rules, component guidelines
CLAUDE.md              context for working on the site with Claude Code
```

Each language has its own root layout, so `<html lang>` is correct. A future app area (login, dashboard) can live in its own route group, such as `src/app/(app)/`.

## Deploy on Vercel

1. In Vercel, choose Add New › Project and import this repository. Next.js is detected, so no settings need changing.
2. For the custom domain, add `hrlevel-up.com` under the project's Settings › Domains and point the DNS as Vercel indicates.

After that, `main` deploys to production and every pull request gets a preview URL.

## Connect Supabase

The clients exist but no page uses them yet, so the site builds and runs without Supabase.

1. Create a Supabase project and copy its URL and publishable key.
2. Locally: `cp .env.example .env.local` and fill in both values.
3. In Vercel: add the same two variables under Settings › Environment Variables.
4. Use `createClient` from `@/lib/supabase/server` on the server or `@/lib/supabase/client` in Client Components.

Turn on Row Level Security on every table: the publishable key is public. When you add login, also add a `src/proxy.ts` that refreshes the session, following the [Supabase guide for Next.js](https://supabase.com/docs/guides/auth/server-side/nextjs).

## Site chat

The floating chat answers with Claude, through `/api/chat`. It needs `ANTHROPIC_API_KEY` (see `.env.example`) when the site is built and when it runs; without it, the button is hidden.

Before launch, because the endpoint is public and every answer costs money:

- Set a monthly spend limit for the key's workspace in the [Claude Console](https://platform.claude.com).
- Add a rate limit rule for `/api/chat` in the Vercel firewall. The route only limits message size and accepts requests from the site itself.

## Pending content

Search for `[` in `src/content/` to find placeholders that still need real data:

- Name of the client with the X and check mark logo (`[Client name]`)

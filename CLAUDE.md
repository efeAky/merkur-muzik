# Music Institution Website — Project Context

## Overview

A front-end website for a music institution, built with Next.js (App Router) and TypeScript. Single-page site: Home, About, and Courses are stacked sections on one page (`app/page.tsx`), navigable via anchor links in the Header (smooth scroll to `#about`, `#courses`, etc.) rather than separate routes. Shared Header/Footer across the page. Alongside it, a small set of SEO article pages (e.g. `/piyano-dersi-cekmekoy`) is statically generated from `data/articles.ts` via `app/[slug]/page.tsx`. Design is sourced from Google Stitch and kept simple for now — a teammate will add animations and refined visual design in a later pass.


## Stack

- Framework: Next.js (App Router)
- Language: TypeScript
- Styling: Tailwind CSS v4 — no `tailwind.config.js`; theme tokens (colors, fonts) are defined via `@theme` in `app/globals.css`
- Animation: GSAP
- Package manager: npm
- Deployment: static HTML export (`output: "export"` in `next.config.ts`) → `out/`, uploaded to Turkey-located shared hosting (Daha.net, Apache/LiteSpeed) so visitor IPs stay in Türkiye (KVKK). Domain: merkursanat.com. Until the DNS switch the live site is still served by Vercel.
  - No Node server in production: no API routes, middleware, ISR, server actions, `next start` or Next image optimization (`images.unoptimized`, so files in `public/images/` are served as-is — keep them reasonably sized). Every route must prerender at build time; metadata routes like `sitemap.ts` need `export const dynamic = "force-static"`.
  - `public/.htaccess` (copied into `out/`) handles https + www redirects, extensionless article URLs (`/piyano-dersi-cekmekoy` → `.html`) and the 404 page

## Folder Structure

This project does **not** use a `src/` directory — `app/`, `components/`, etc. live at the project root.

```
app/
  page.tsx              # home — renders all sections
  layout.tsx            # root layout, site-wide metadata (title template, Search Console verification)
  [slug]/page.tsx       # SEO article pages, one per entry in data/articles.ts (unknown slugs 404)
  sitemap.ts, robots.ts # generated /sitemap.xml and /robots.txt
  fonts/                # self-hosted Material Symbols subset (only the icons in use), loaded via next/font/local
components/
  Header.tsx            # nav with root-relative anchor links (/#about) so it works on sub-pages too
  Footer.tsx
  Article.tsx           # renders an SEO article (H1 title, sections as H2→H6 per the SEO brief)
  LocalBusinessJsonLd.tsx # schema.org LocalBusiness JSON-LD, rendered on the home page
  sections/             # HomeSection, AboutSection, CoursesSection, ContactSection (each wraps its own <section id="...">)
data/                   # typed content — courses.ts, articles.ts, localBusiness.ts (JSON-LD), etc.
lib/                    # utils, shared helpers — site.ts holds the canonical origin (https://www.merkursanat.com)
public/
  .htaccess               # Apache/LiteSpeed rules for the static export on the Turkish host
  images/                 # site imagery, logos, icons
docs/
  gorsel-kaynaklari.md    # source, license and edits for every image in public/images/
```

SEO status, open decisions and next steps: `tasks/seo-summary.md`.

Update this section whenever the real structure changes — it should reflect reality, not a plan.

## Component Conventions

- `app/page.tsx` is a Server Component and only composes/renders section components from `components/sections/` (wrapped by `Header`/`Footer`) — no UI markup, styling, or logic written directly inside `page.tsx`
- Each section (`HomeSection`, `AboutSection`, `CoursesSection`) renders its own `<section id="...">` with a matching `id` (`home`, `about`, `courses`) so the Header's anchor links (`#about`, `#courses`) can scroll to it
- Component files: `PascalCase.tsx`
- `page.tsx` / `layout.tsx`: default export (required by Next.js)
- Everything in `components/`: named export — `export function Footer() {}`
- Only declare a local `interface ComponentNameProps {}` when the component actually takes props, and type the ones it takes — an empty interface allows any non-nullish value and triggers the `@typescript-eslint/no-empty-object-type` lint warning, so prop-less components should just be `export function ComponentName() {}` with no props parameter
- `'use client'` only on components that actually need it (interactivity, future animation hooks, form state) — Server Components stay the default everywhere else
- Content/data (e.g. course listings) lives in typed objects under `data/` — never hardcoded inline inside a component
- Fonts and images are self-hosted (`next/font` or `public/`) — no external CDN/URL assets (Google Fonts `<link>`, remote textures, hotlinked images), since each one sends visitor IPs abroad (KVKK). Adding a new Material Symbols icon means re-downloading the subset in `app/fonts/` (see the comment in `app/layout.tsx`)
- Every image in `public/images/` must have a row in `docs/gorsel-kaynaklari.md` (source link, photographer, license, edits). Only use Unsplash, Pexels, StockCake (CC0) or the academy's own photos — never Pinterest, Google Images or other sites, even after editing them with AI. Crop or blur brand logos, and avoid recognizable faces

## Privacy, Analytics & KVKK

Decision (2026-12-02): the site has **no analytics, tracking or cookies**, and that is intentional.

- Do not add Google Analytics, Google Tag Manager, Vercel Analytics/Speed Insights, Meta Pixel or similar. They send every visitor's IP and a cookie ID to servers abroad (KVKK md. 9). Google's data processing terms have no Türkiye standard contract, so there is no practical legal basis for that transfer.
- The same applies to third-party embeds that load in the visitor's browser (YouTube, Google Maps iframe, Instagram widget). Use plain links instead, as the Contact section does.
- Traffic is measured with **Google Search Console** only (`metadata.verification` in `app/layout.tsx`, which renders the `google-site-verification` meta tag; added in PR #11). It needs no code on the page and collects nothing from visitors. Keep that tag when changing hosting.
- If the academy ever asks for analytics, agree on it with them first. Prefer cookieless analytics hosted on the same Turkey-located server. Only if third-party cookies are truly needed:
  1. Finish and enable `components/CookieConsentBanner.tsx`. Its accept/reject handlers are still TODOs. The script must not load before "Kabul Et", and "Reddet" must be as easy as accepting.
  2. Update `components/legal/PrivacyPolicyContent.tsx` (it says no cookies are used) and `components/legal/KvkkContent.tsx` §3 (recipients and transfers abroad).
  3. Sort out the cross-border transfer basis (KVKK md. 9) before going live.

## Responsiveness

- Mobile-first: base Tailwind classes target small screens, `sm:` / `md:` / `lg:` breakpoints layer up from there
- Every page and shared component (Header, Footer) must be checked at mobile, tablet, and desktop widths before being considered done

## Naming

- Event handler props: `onClick`; internal handler functions: `handleClick`
- Booleans: `isOpen`, `isLoading`, `hasError`

## Environment Variables

None yet — this is a static front end for now. If a contact form or any API integration is added later, credentials will live in `.env.local` (gitignored) and be documented here.

## Commands

- Dev: `npm run dev`
- Build: `npm run build` (writes the static site to `out/`; upload the contents of `out/`, including the hidden `.htaccess`)
- Lint: `npm run lint`

## Team Rules

- Update this file in the same PR/commit as any change to the conventions it describes — don't let it drift from reality
- One-off component build specs (what a specific section needs to contain, e.g. "Hero needs a headline, subtext, one CTA") belong in the task description — not in this file
- Base structure and page scaffolding is owned by [you]; animation and design polish is owned by [friend] — keep changes to `components/` scoped so both of you aren't editing the same files at once where avoidable
- No direct pushes to `main` — all changes go through a feature branch + Pull Request
- Every PR needs at least one review (from the other person) before merging
- Suggested branch naming: `feat/hero-section`, `fix/footer-mobile`, `chore/update-deps`, etc.

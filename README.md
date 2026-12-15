# CIYA Technologies — marketing website

Next.js (App Router) site for a studio offering web design, web development, mobile apps, SEO and AI development.

## Requirements

- Node.js **22** (Next.js 16 needs ≥ 20.9). With nvm: `nvm use` (reads `.nvmrc`).

## Getting started

```bash
cp .env.example .env.local   # then fill in the values
npm install
npm run dev                  # http://localhost:3000
```

| Script          | What it does                     |
| --------------- | -------------------------------- |
| `npm run dev`   | Development server               |
| `npm run build` | Production build                 |
| `npm start`     | Serve the production build       |
| `npm run lint`  | ESLint                           |

## Project structure

```
app/                  Routes (pages, API route, sitemap, robots, OG image)
  api/contact/        Contact form endpoint (validation, honeypot, rate limit)
  services/[slug]/    One template for all five service pages
components/
  brand/              Preloader
  layout/             Header, Footer, NavLinks, MobileMenu
  sections/           Page sections (Hero, ServicesIndex, ServiceVisual, Faq, ContactForm, …)
  ui/                 Building blocks (Button, TextLink, Section, SectionHeader, Prose, …)
lib/                  Content data, SEO helpers, validation schema, utilities
src/config/site.ts    Company details and ALL placeholder content
brand-theme/theme.md  Brand colours (source of truth)
```

Data flows one way: `src/config/site.ts` and `lib/services.ts` hold content → `components/sections` render it → `app/*/page.tsx` compose sections. Components are Server Components unless they need interactivity (`"use client"` is only on the nav, mobile menu, contact form, hero terminal and preloader).

## Design system

- **Type:** Hanken Grotesk (brand font from theme.md, headings and body), IBM Plex Mono (labels, code). Loaded with `next/font` in `app/layout.tsx`.
- **Shape:** square corners, 1px borders, no shadows. Don't add `rounded-*` or `shadow-*`.
- **Layout:** 12-column grid, left-aligned. Use `Section` (with `space` and `tone`) and `SectionHeader` for new sections.
- **Colour:** mostly neutral. Buttons use Green Blue (`primary`). Pink (`highlight`) is for a few markers only, never as a section background; blue/moonstone (`accent-text`) for links. Numbered items use the theme accent colours via `NumberTile` / `ColorStrip` (order and contrast notes in `lib/palette.ts`).
- **Motion:** the hero terminal (on load), the services list hover, and one looping animation per service page (`components/service-animations`). All respect reduced motion.

## Editing content

- **Company name, contact details, social links, testimonials, portfolio:** `src/config/site.ts` (search for `TODO`).
- **Service page copy and FAQs:** `lib/services.ts`.
- **Colours:** `brand-theme/theme.md` → mirrored as CSS variables at the top of `app/globals.css`. Use Tailwind classes such as `bg-primary`, `text-accent-text`, `text-muted`; never raw hex values.

## Contact form

The form validates with the same Zod schema in the browser and in `app/api/contact/route.ts`. The route also rejects cross-origin and non-JSON requests, caps body size, rate-limits by IP and silently drops honeypot submissions. It currently only logs the enquiry (without personal details). To send email, follow the `TODO` in the route and add the keys from `.env.example`.

## Security

`next.config.ts` sets a Content Security Policy, HSTS, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` and `Permissions-Policy`. If you add third-party scripts, fonts or embeds, add their domains to the CSP there.

## SEO

Per-page titles, descriptions, canonical URLs and Open Graph/Twitter cards (`lib/seo.ts`), `sitemap.xml`, `robots.txt`, a generated OG image, and JSON-LD for `Organization`, `WebSite`, `Service` and `FAQPage`. Set `NEXT_PUBLIC_SITE_URL` to the production domain so these URLs are correct.

## Deploy (Vercel recommended)

1. Push the repo to GitHub and import it in Vercel.
2. Add the environment variables from `.env.example` (at minimum `NEXT_PUBLIC_SITE_URL`).
3. Deploy. Vercel detects Next.js automatically; no extra config is needed.

On another host: `npm run build && npm start` behind HTTPS. The in-memory rate limiter is per server instance; use a shared store (e.g. Redis) if you run several.

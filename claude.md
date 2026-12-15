# Build Instructions: Tech Startup Website (Next.js)
 
You are building the marketing website for a startup tech company that offers:
 
1. **Website Creation / Web Design**
2. **Web Development** (custom web apps, e-commerce, CMS builds)
3. **Mobile App Development** (iOS, Android, cross-platform)
4. **SEO** (technical SEO, content strategy, local SEO, audits)
5. **AI Development** (chatbots, automation, custom AI integrations, LLM-powered tools)
 
Read this entire file before writing any code. Follow it step by step.
 
---
 
## 1. Source Files You Must Use
 
### Theme: `theme.md` (project root)
- **Read `theme.md` first.** It is the single source of truth for all colors (and any fonts or spacing it defines).
- Do **not** invent or hard-code colors. Map every color from `theme.md` into:
  - CSS variables in `app/globals.css` (e.g. `--color-primary`, `--color-secondary`, `--color-accent`, `--color-background`, `--color-foreground`)
  - The Tailwind config (`tailwind.config.ts`, or `@theme` if using Tailwind v4) so classes like `bg-primary` and `text-accent` work.
- If `theme.md` is missing a color you need (for example a border or muted color), derive it from the existing palette and **document the derivation in a comment**.
- Make sure text/background combinations meet **WCAG AA contrast**. If a pair from `theme.md` fails, tell me instead of silently changing it.
- Support **light and dark mode** only if `theme.md` provides values for both. Otherwise build a single theme.
 
### Logo: `/public` folder
- Find the logo file in `/public` (look for files named like `logo.*`, `logo.svg`, `logo.png`).
- Use it with `next/image` in the **header**, **footer**, and as the basis for the **favicon / app icons** and **Open Graph image**.
- Always provide meaningful `alt` text (the company name + "logo").
- If the logo is an SVG, keep it as SVG. If it is a PNG, do not upscale it.
- Do not modify or recolor the original file. If a light/dark variant is needed, tell me.
 
---
 
## 2. Tech Stack
 
- **Next.js** (latest stable, **App Router**) with **TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for subtle animations (keep them tasteful and respect `prefers-reduced-motion`)
- **lucide-react** for icons
- **React Hook Form + Zod** for form handling and validation
- Use **Server Components by default**; add `"use client"` only where interactivity requires it.
- Use `next/font` for fonts (use fonts from `theme.md` if specified; otherwise a clean modern sans-serif such as Inter or Geist).
- No unnecessary dependencies. Ask before adding anything heavy.
 
---
 
## 3. Site Structure
 
```
/                         Home
/services                 Services overview
/services/web-design      Website Creation & Design
/services/web-development Web Development
/services/mobile-apps     Mobile App Development
/services/seo             SEO
/services/ai-development  AI Development
/about                    About the company
/portfolio                Case studies / projects (use clearly marked placeholders)
/process                  How we work
/contact                  Contact page with form
/privacy-policy           Privacy policy (basic placeholder)
/terms                    Terms of service (basic placeholder)
```
 
Also include a custom `not-found.tsx` (404) page and a `loading.tsx` where useful.
 
### Home page sections (in order)
1. **Hero**: strong headline, one-sentence value proposition, primary CTA ("Start Your Project") and secondary CTA ("View Our Work").
2. **Services grid**: five cards (one per service) with icon, short description, and link.
3. **Why choose us**: 3-4 differentiators (speed, modern tech, transparent pricing, post-launch support).
4. **Process**: simple 4-step flow (Discover, Design, Build, Launch & Grow).
5. **Tech stack strip**: logos/names of technologies we use (Next.js, React, Node.js, React Native, Flutter, Python, OpenAI, etc.).
6. **Featured work**: 2-3 portfolio placeholders.
7. **Testimonials**: placeholder testimonials, clearly marked.
8. **Final CTA banner**: "Ready to build something great?" with a contact button.
 
### Each service page
- Hero with service name and benefit-driven headline
- What we offer (feature list)
- How we do it (short process)
- Technologies used
- FAQ (4-5 questions, with FAQ structured data)
- CTA to contact page
 
### Global components
- **Header**: logo, navigation, "Get a Quote" button, mobile hamburger menu, sticky on scroll.
- **Footer**: logo, short blurb, service links, company links, contact details, social links, copyright year generated dynamically.
 
---
 
## 4. Contact Form
 
- Fields: name, email, phone (optional), service interested in (dropdown of the 5 services), budget range (optional dropdown), message.
- Validate with Zod on client **and** server.
- Submit to a Next.js route handler at `app/api/contact/route.ts`.
- For now, the route should validate the data and log it / return success. Add a clearly commented place to plug in an email provider (Resend, Nodemailer, etc.) and read credentials from environment variables.
- Include a honeypot field for basic spam protection.
- Show clear success and error states, and disable the button while submitting.
- Create a `.env.example` listing any variables needed.
 
---
 
## 5. Content Guidelines
 
- Tone: confident, modern, clear, friendly. No buzzword soup.
- Write real, benefit-focused copy. **Do not use lorem ipsum.**
- Anything I must replace (company name, phone, email, address, social links, testimonials, portfolio items) goes in **one config file**: `src/config/site.ts`. Reference it everywhere so I only edit one place.
- Mark placeholder content clearly with `// TODO:` comments.
- Use a placeholder company name from the config (e.g. `siteConfig.name`) so it can be changed easily.
 
---
 
## 6. SEO Requirements
 
Since we sell SEO, the site itself must be excellent at it.
 
- Unique `title` and `description` for every page via the Metadata API.
- Open Graph and Twitter card metadata, using the logo-based OG image.
- `app/sitemap.ts` and `app/robots.ts`.
- Canonical URLs.
- JSON-LD structured data: `Organization`, `WebSite`, `Service` (on service pages), and `FAQPage` (on pages with FAQs).
- Semantic HTML: one `h1` per page, logical heading order, `<main>`, `<nav>`, `<header>`, `<footer>`.
- Descriptive link text and image alt text.
- Fast loading: use `next/image`, lazy-load below-the-fold content, avoid layout shift.
- Target Lighthouse scores of **90+** for Performance, Accessibility, Best Practices, and SEO.
 
---
 
## 7. Design Direction
 
- Modern, clean, professional, and tech-forward. Plenty of white space.
- Use the `theme.md` palette consistently: primary for key actions, accent for highlights, neutral tones for body text and backgrounds.
- Consistent spacing, rounded corners, and subtle shadows.
- Smooth but restrained animation: fade-up on scroll, hover states on cards and buttons.
- Fully **responsive**: design mobile-first and test at 360px, 768px, 1024px, and 1440px.
- Accessible: keyboard navigation, visible focus states, ARIA labels where needed, sufficient contrast.
 
---
 
## 8. Suggested Folder Structure
 
```
app/
  (pages as listed above)
  api/contact/route.ts
  layout.tsx
  globals.css
  sitemap.ts
  robots.ts
components/
  layout/      (Header, Footer, MobileMenu)
  sections/    (Hero, ServicesGrid, Process, Testimonials, CTA, FAQ, etc.)
  ui/          (Button, Card, Container, SectionHeading, Input, etc.)
src/config/site.ts
lib/           (utils, validation schemas)
public/        (logo and static assets)
theme.md
```
 
---
 
## 9. Working Process
 
1. Read `theme.md` and locate the logo in `/public`.
2. Briefly summarise the theme colors and logo file you found, then proceed.
3. Set up the project foundation: Tailwind theme, fonts, layout, config file.
4. Build the reusable UI components.
5. Build the pages one by one, starting with Home.
6. Add SEO, structured data, sitemap, and robots.
7. Build and wire up the contact form.
8. Run `npm run lint` and `npm run build` and fix every error and warning.
9. Give me a short summary: what was built, what placeholders I need to replace, and how to run the project.
 
If anything is ambiguous, make a sensible decision, note it in your summary, and keep going rather than stopping to ask, unless it affects the theme or logo.
 
---
 
## 10. Definition of Done
 
- [ ] All colors come from `theme.md` with no stray hard-coded hex values
- [ ] Logo is used in header, footer, favicon, and OG image
- [ ] All pages in the site structure exist and are linked in navigation
- [ ] Fully responsive and accessible
- [ ] Contact form works end to end (validation, honeypot, API route)
- [ ] SEO metadata, sitemap, robots, and structured data in place
- [ ] `npm run lint` and `npm run build` pass cleanly
- [ ] All placeholder content centralized and marked with `TODO`
- [ ] README updated with setup, run, and deploy instructions (Vercel recommended)
 
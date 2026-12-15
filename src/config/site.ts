/**
 * Site-wide settings and every piece of placeholder content.
 * Edit this file to rebrand or replace placeholders — nothing else needs to change.
 */

export const siteConfig = {
  // TODO: confirm the legal / trading name.
  name: "CIYA Technologies",
  shortName: "CIYA",
  tagline: "We build websites that load fast and rank.",
  description:
    "CIYA Technologies designs and builds websites, web apps, mobile apps and AI tools, then does the SEO so people find them.",
  // TODO: set to the production domain (also set NEXT_PUBLIC_SITE_URL in the deploy environment).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com",
  // TODO: set your locale (used for Open Graph).
  locale: "en_US",

  // Switch sections on or off without deleting their code.
  features: {
    // TODO: set to true once real case studies are added to `portfolio` below.
    portfolio: false,
  },

  logo: {
    // Original file name kept as uploaded; spaces and brackets are URL-encoded.
    svg: "/ciya-c-mark%20(1).svg",
    png: "/ciya-c-mark.png",
    width: 410,
    height: 472,
  },

  contact: {
    // TODO: replace with real contact details.
    email: "info@ciya-tech.com",
    phone: "0790855176",
    address: "46 Tesla Crescent,Johannesburg, South Africa",
    hours: "Mon–Fri, 09:00–17:00",
  },

  // TODO: replace with real profile URLs (remove any you don't use).
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "GitHub", href: "https://github.com/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "X", href: "https://x.com/" },
  ],

  // TODO: add real client quotes (with written permission). While this list
  // only holds the placeholder below, the site shows it with a "Placeholder" label.
  testimonials: [
    {
      quote: "A short quote from a real client about what we built and what changed for them goes here.",
      name: "Client name",
      role: "Role, Company",
      placeholder: true,
    },
  ],

  // TODO: replace with real case studies and add a screenshot for each.
  // Items with placeholder: true are labelled on the site.
  portfolio: [
    {
      title: "Online store rebuild",
      client: "Retail client (placeholder)",
      service: "web-development",
      summary:
        "Moved a growing store from a slow theme to a custom Next.js storefront on top of Shopify, keeping all products, customers and order history.",
      scope: "Storefront, checkout, product data migration, redirects",
      placeholder: true,
    },
    {
      title: "Patient booking app",
      client: "Clinic group (placeholder)",
      service: "mobile-apps",
      summary:
        "A React Native app for booking and rescheduling appointments across several clinics, with SMS and push reminders.",
      scope: "iOS and Android app, booking API, reminders",
      placeholder: true,
    },
    {
      title: "Support assistant",
      client: "Software company (placeholder)",
      service: "ai-development",
      summary:
        "An assistant that answers questions from the help centre and passes anything it can't handle to a support agent with the conversation attached.",
      scope: "Chat widget, help-centre indexing, agent hand-off",
      placeholder: true,
    },
  ],

} as const;

export type SiteConfig = typeof siteConfig;

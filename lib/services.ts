export type Faq = { question: string; answer: string };

export type Service = {
  slug: string;
  name: string;
  /** One plain sentence for the services index. */
  summary: string;
  /** Short, specific H1 for the service page. */
  headline: string;
  intro: string;
  offerings: { title: string; description: string }[];
  process: string[];
  technologies: string[];
  faqs: Faq[];
};

export const services: Service[] = [
  {
    slug: "web-design",
    name: "Website design",
    summary: "Marketing sites for companies that have outgrown their template.",
    headline: "Websites that explain what you do.",
    intro:
      "We plan, design and build your marketing site, write or edit the copy, and hand you a CMS you can update without calling us.",
    offerings: [
      { title: "Sitemap and wireframes", description: "We agree on every page and what it needs to say before anything is designed." },
      { title: "Visual design in Figma", description: "Desktop and mobile designs you can click through and comment on." },
      { title: "Copywriting", description: "We write the copy or edit yours so it reads clearly and ranks." },
      { title: "CMS setup", description: "Edit text, images and pages yourself. We record a short walkthrough video for your team." },
      { title: "Accessibility checks", description: "Contrast, keyboard navigation and screen reader labels are tested before launch." },
      { title: "Launch", description: "Domain, SSL, redirects from your old site and analytics, all set up." },
    ],
    process: [
      "One workshop to agree on audience, goals and the pages you need",
      "Wireframes for every page, reviewed in a single call",
      "Visual designs, with two rounds of changes included",
      "Build, test on real phones, move your domain and launch",
    ],
    technologies: ["Figma", "Next.js", "Tailwind CSS", "Sanity", "Vercel"],
    faqs: [
      { question: "What do you need from us to start?", answer: "Your goals, any brand assets you have, and access to your current site if there is one. We guide you through the rest." },
      { question: "Can I update the site myself?", answer: "Yes. We connect a CMS so your team can change text, images and pages, and we record a walkthrough so nobody has to remember how." },
      { question: "Do you write the copy?", answer: "We can write it from scratch or edit what you have. Either way you approve every page before it goes live." },
      { question: "Will my Google rankings drop if we redesign?", answer: "Not if the move is done properly. We map every old URL to its new one and set up redirects before launch." },
    ],
  },
  {
    slug: "web-development",
    name: "Web development",
    summary: "Custom web apps, online stores and client portals.",
    headline: "Web apps built around how your business runs.",
    intro:
      "Booking systems, dashboards, portals and online stores. We scope it in writing, build it in stages and hand over the code when it's done.",
    offerings: [
      { title: "Custom web applications", description: "Portals, dashboards and internal tools that replace spreadsheets and email threads." },
      { title: "Online stores", description: "Shopify or custom storefronts with payments, stock and order emails set up." },
      { title: "Integrations", description: "We connect your payment provider, CRM, accounting software or any service with an API." },
      { title: "Logins and permissions", description: "Accounts, roles and audit logs so each person sees only what they should." },
      { title: "Hosting and monitoring", description: "Deployed on infrastructure you own, with error alerts going to us and you." },
      { title: "Support plans", description: "Updates, fixes and small features once you're live." },
    ],
    process: [
      "Discovery: requirements, data model and a written scope",
      "Clickable prototype of the main screens",
      "Build in short sprints with a demo at the end of each",
      "Testing, data migration, launch and handover of all accounts",
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Stripe", "Shopify"],
    faqs: [
      { question: "Who owns the code?", answer: "You do. On final payment we transfer the repository, hosting accounts and documentation to you." },
      { question: "Can you work with our existing system?", answer: "Usually, yes. We often build on top of an existing database or API rather than replacing it." },
      { question: "How do we get started?", answer: "With a discovery phase where we agree requirements and scope in writing. Then we build in stages, with a demo after each one." },
      { question: "What happens after launch?", answer: "You can take it in-house or move to a support plan that covers updates, fixes and small features." },
    ],
  },
  {
    slug: "mobile-apps",
    name: "Mobile apps",
    summary: "iOS and Android apps from one codebase.",
    headline: "One app, on iPhone and Android.",
    intro:
      "We build in React Native or Flutter so you launch on both stores from a single codebase. We go native only when your app needs it.",
    offerings: [
      { title: "Cross-platform build", description: "React Native or Flutter, so iOS and Android share most of their code." },
      { title: "Native modules", description: "Swift or Kotlin for Bluetooth, payments or anything the frameworks can't do well." },
      { title: "App design", description: "Screens that follow each platform's conventions, tested with real users." },
      { title: "Backend", description: "Accounts, push notifications, offline sync and payments." },
      { title: "Store submission", description: "Listings, screenshots, privacy forms and review on both stores." },
      { title: "Releases", description: "Crash reporting, analytics and regular releases after launch." },
    ],
    process: [
      "Pick the three or four journeys the first version must do well",
      "A prototype you can try on your own phone",
      "Build with test builds sent to you every sprint",
      "Store submission, launch and a plan for version two",
    ],
    technologies: ["React Native", "Expo", "Flutter", "Swift", "Kotlin", "Firebase"],
    faqs: [
      { question: "Native or cross-platform?", answer: "Cross-platform for most business apps, since one codebase is simpler to build and maintain. Native when you need heavy device features." },
      { question: "Do you design the app as well?", answer: "Yes. We design the screens and test them with real users before we build." },
      { question: "Do you handle the App Store and Google Play?", answer: "Yes, including listings, privacy declarations and responding to review feedback." },
      { question: "Can you take over an app someone else built?", answer: "Yes. We start with a code audit and tell you honestly whether to fix it or rebuild." },
    ],
  },
  {
    slug: "seo",
    name: "SEO",
    summary: "Technical fixes, content plans and local search.",
    headline: "Show up when customers search for what you sell.",
    intro:
      "We start with an audit, fix what's broken on the technical side, then publish content around the searches your customers actually make.",
    offerings: [
      { title: "Audit", description: "A ranked list of what's holding your site back, with the fix for each item." },
      { title: "Technical fixes", description: "Speed, indexing, broken links, structured data and Core Web Vitals." },
      { title: "Keyword research", description: "The terms your customers use, grouped by page and by intent." },
      { title: "Content", description: "Service pages and articles written for people first, then optimised." },
      { title: "Local SEO", description: "Google Business Profile, directory listings and location pages." },
      { title: "Reporting", description: "Rankings, traffic and enquiries, in one page you can forward to your boss." },
    ],
    process: [
      "Crawl the site and compare it with three competitors",
      "Fix technical issues first",
      "Publish and update content on an agreed schedule",
      "Report on results and adjust the plan",
    ],
    technologies: ["Search Console", "GA4", "Ahrefs", "Screaming Frog", "PageSpeed Insights", "Schema.org"],
    faqs: [
      { question: "When will we see results?", answer: "Technical fixes usually show up first. Ranking for competitive terms takes steady, consistent work, and we report progress as it happens." },
      { question: "Do you guarantee page-one rankings?", answer: "No. Nobody can honestly guarantee that. We guarantee the work gets done and reported." },
      { question: "Can you do SEO on a site you didn't build?", answer: "Yes. We work on WordPress, Shopify, Webflow and custom sites." },
      { question: "Do you write the content?", answer: "Yes. We write service pages and articles, or edit drafts from your team." },
    ],
  },
  {
    slug: "ai-development",
    name: "AI development",
    summary: "Chat assistants and automations that work on your own data.",
    headline: "AI that answers customer questions and clears admin.",
    intro:
      "We start with one problem, like a support inbox or a manual data-entry job, and build a working version on your own data.",
    offerings: [
      { title: "Support assistants", description: "Answers questions from your help docs and hands off to a person with the full conversation." },
      { title: "Document processing", description: "Pull fields out of invoices, forms and contracts into your systems." },
      { title: "Internal search", description: "Ask questions across your policies, wikis and shared drives." },
      { title: "Workflow automation", description: "Sort incoming email, draft replies and update your CRM." },
      { title: "Guardrails", description: "Access controls, logging and a human check on anything that matters." },
      { title: "Quality tracking", description: "We measure accuracy and usage so you can see whether it's working." },
    ],
    process: [
      "Pick one use case and decide how we'll measure success",
      "Build a proof of concept on a sample of your data",
      "Add guardrails, logging and the integrations it needs",
      "Launch to a small group, measure, then widen",
    ],
    technologies: ["OpenAI", "Anthropic Claude", "Python", "pgvector", "Node.js"],
    faqs: [
      { question: "Is our data used to train the models?", answer: "No. We use providers and settings that don't train on your data, and we keep sensitive fields out of prompts where we can." },
      { question: "What can AI realistically automate?", answer: "Answering repeat questions, sorting requests, drafting replies and pulling data out of documents. It still needs a person for judgement calls." },
      { question: "How do we start?", answer: "With a proof of concept on your own data, so you see it working before committing to more." },
      { question: "Can the assistant hand over to a person?", answer: "Yes. The conversation goes to your team with the context attached, so the customer doesn't repeat themselves." },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

/** The four project phases, used on Home and /process. */
export const processSteps = [
  { title: "Discover", description: "A workshop and a written scope, so we agree on what gets built before we start." },
  { title: "Design", description: "Wireframes, then designs you can click through on your phone. Nothing gets built until you approve it." },
  { title: "Build", description: "Short sprints with a demo at the end of each one. You'll see it working long before launch." },
  { title: "Launch and grow", description: "We launch, watch the error logs, fix what comes up and plan the next round of improvements." },
];

export const techStack = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "React Native",
  "Flutter",
  "Python",
  "PostgreSQL",
  "OpenAI",
  "Figma",
  "AWS",
  "MongoDB",
  "Docker",
  "Cloudflare",
  "ClaudeCode",
  "N8N"

];

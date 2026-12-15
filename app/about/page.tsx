import { PageHero } from "@/components/sections/PageHero";
import { WhatYouGet } from "@/components/sections/WhatYouGet";
import { ContactCta } from "@/components/sections/ContactCta";
import { Capabilities } from "@/components/sections/Capabilities";
import { Section } from "@/components/ui/Section";
import { NumberTile } from "@/components/ui/NumberTile";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/src/config/site";

export const metadata = pageMetadata({
  title: "About us",
  description: `${siteConfig.name} is a small design and engineering team building websites, apps and AI tools for growing businesses.`,
  path: "/about",
});

const principles = [
  { title: "Agree the scope first", text: "You get a written scope before we start. Changes are discussed and agreed before they're built." },
  { title: "Show, don't report", text: "You see working software regularly. If something is behind, you hear it from us first." },
  { title: "Build it to be handed over", text: "Plain code, written documentation and accounts in your name, so you're never locked in to us." },
  { title: "Stay after launch", text: "Most of our work is with clients we've already shipped something for." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About"
        title="A small team that designs, builds and ships."
        intro={`${siteConfig.name} does the design, development, SEO and AI work in-house, so nothing gets lost between agencies.`}
      />

      <Section labelledBy="story-heading" space="loose">
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 id="story-heading" className="font-mono text-sm font-normal tracking-normal text-muted lg:col-span-3 lg:pt-2">
            Why we started
          </h2>
          {/* TODO: replace with your own founding story, in your own words. */}
          <div className="space-y-6 font-display text-2xl leading-snug sm:text-3xl lg:col-span-8">
            <p>
              We kept meeting businesses that were paying a designer, a developer, an SEO freelancer and now an AI
              consultant, and none of them were talking to each other.
            </p>
            <p className="text-muted">
              So we built a team that does all four. One brief, one plan, one invoice, and the person who designed
              your site is in the room when it gets built.
            </p>
          </div>
        </div>
      </Section>

      <Capabilities />

      <Section labelledBy="principles-heading">
        <h2 id="principles-heading" className="max-w-2xl text-4xl leading-[1.05] font-semibold sm:text-5xl">
          How we work with clients.
        </h2>
        <ol className="mt-14 grid gap-x-16 md:grid-cols-2">
          {principles.map((p, i) => (
            <li key={p.title} className="border-t border-foreground py-8">
              <NumberTile index={i} size="sm" />
              <h3 className="mt-5 text-2xl font-semibold">{p.title}</h3>
              <p className="mt-2 max-w-md text-muted">{p.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <WhatYouGet />
      <ContactCta />
    </>
  );
}

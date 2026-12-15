import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { WorkEntry } from "@/components/sections/WorkEntry";
import { Testimonial } from "@/components/sections/Testimonial";
import { ContactCta } from "@/components/sections/ContactCta";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/src/config/site";

export const metadata = pageMetadata({
  title: "Portfolio",
  description: "Projects across website design, web development, mobile apps, SEO and AI development.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  // Hidden until real case studies exist (see siteConfig.features.portfolio).
  if (!siteConfig.features.portfolio) notFound();

  return (
    <>
      <PageHero
        label="Portfolio"
        title="Recent projects."
        intro="A few things we've built. Ask us for the full write-up of any project, including what went wrong."
      />
      <Section labelledBy="projects-heading">
        <h2 id="projects-heading" className="sr-only">
          Projects
        </h2>
        {/* TODO: projects are placeholders. Edit them in src/config/site.ts. */}
        <div className="space-y-24">
          {siteConfig.portfolio.map((project, i) => (
            // Alternate sides so the page doesn't read as a repeated template.
            <div key={project.title} className="grid lg:grid-cols-12">
              <WorkEntry
                project={project}
                size="feature"
                className={i % 2 === 0 ? "lg:col-span-8" : "lg:col-span-8 lg:col-start-5"}
              />
            </div>
          ))}
        </div>
      </Section>
      <Testimonial />
      <ContactCta />
    </>
  );
}

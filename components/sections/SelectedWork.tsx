import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TextLink } from "@/components/ui/TextLink";
import { siteConfig } from "@/src/config/site";
import { WorkEntry } from "./WorkEntry";

/** Asymmetric layout: one featured project, the rest stacked beside it. */
export function SelectedWork({ index = "03" }: { index?: string }) {
  const [featured, ...rest] = siteConfig.portfolio;

  return (
    <Section labelledBy="work-heading">
      <SectionHeader id="work-heading" index={index} label="Selected work" title="Recent projects." />
      <div className="mt-16 grid gap-14 lg:grid-cols-12">
        <WorkEntry project={featured} size="feature" className="lg:col-span-7" />
        <div className="space-y-14 lg:col-span-4 lg:col-start-9 lg:pt-24">
          {rest.map((project) => (
            <WorkEntry key={project.title} project={project} />
          ))}
        </div>
      </div>
      <TextLink href="/portfolio" className="mt-14">
        All projects
      </TextLink>
    </Section>
  );
}

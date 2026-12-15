import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TextLink } from "@/components/ui/TextLink";
import { processSteps } from "@/lib/services";
import { paletteAt } from "@/lib/palette";

/** Full-bleed dark section: the four phases as a horizontal timeline. */
export function ProcessTimeline({ index = "02" }: { index?: string }) {
  return (
    <Section labelledBy="process-heading" tone="dark">
      <SectionHeader
        id="process-heading"
        index={index}
        label="How a project runs"
        title="Four phases, start to launch."
        intro="Every project, from a marketing site to a mobile app, follows the same four phases."
        onDark
      />
      <ol className="mt-16 grid border-brand-light/20 sm:grid-cols-2 lg:grid-cols-4 lg:border-l">
        {processSteps.map((step, i) => (
          <li key={step.title} className="border-t border-brand-light/20 py-8 lg:border-t-0 lg:border-r lg:px-8 lg:py-0">
            <span className={`font-display text-7xl font-semibold ${paletteAt(i).onDark}`}>{i + 1}</span>
            <h3 className="mt-6 text-2xl font-semibold">{step.title}</h3>
            <p className="mt-3 text-brand-light/80">{step.description}</p>
          </li>
        ))}
      </ol>
      <TextLink href="/process" className="mt-14 text-brand-light">
        More on how we work
      </TextLink>
    </Section>
  );
}

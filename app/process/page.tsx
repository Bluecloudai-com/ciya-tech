import { PageHero } from "@/components/sections/PageHero";
import { ContactCta } from "@/components/sections/ContactCta";
import { Faq } from "@/components/sections/Faq";
import { Section } from "@/components/ui/Section";
import { NumberTile } from "@/components/ui/NumberTile";
import { processSteps } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our process",
  description: "How a project runs: discovery and a written scope, design, build sprints with demos, then launch and support.",
  path: "/process",
});

const stepDetails: Record<string, string> = {
  Discover: "Kickoff workshop · goals and audience · written scope",
  Design: "Sitemap · wireframes · clickable prototype",
  Build: "Short sprints · demo every sprint · device testing",
  "Launch and grow": "Launch checklist · fixes after launch · support plan",
};

const processFaqs = [
  { question: "How do you start a project?", answer: "With a discovery workshop. We agree the scope in writing, and you approve each phase before work on it starts." },
  { question: "How involved do I need to be?", answer: "A kickoff workshop, short regular check-ins and feedback on designs and demos. We handle the rest." },
  { question: "What happens after launch?", answer: "We fix anything we built that breaks, and you can move to a support plan or take it in-house." },
  { question: "Can we start small?", answer: "Yes. A lot of clients start with one service or a proof of concept and add to it once they've seen how we work." },
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        label="Process"
        title="How a project runs."
        intro="Four phases. You always know what we're working on and what comes next."
      />
      <Section labelledBy="steps-heading" space="loose">
        <h2 id="steps-heading" className="sr-only">
          The four phases
        </h2>
        <ol>
          {processSteps.map((step, i) => (
            <li key={step.title} className="grid gap-4 border-t border-foreground py-12 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-2">
                <NumberTile index={i} size="lg" />
              </div>
              <div className="lg:col-span-4">
                <h3 className="text-4xl font-semibold">{step.title}</h3>
              </div>
              <div className="lg:col-span-5 lg:col-start-8">
                <p className="text-lg">{step.description}</p>
                <p className="mt-4 font-mono text-sm text-muted">{stepDetails[step.title]}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <Faq faqs={processFaqs} title="Working with us" />
      <ContactCta />
    </>
  );
}

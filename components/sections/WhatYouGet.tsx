import { Section } from "@/components/ui/Section";
import { ColorStrip } from "@/components/ui/ColorStrip";

const points = [
  { term: "A written scope", detail: "Agreed before we start, so everyone knows exactly what's being built." },
  { term: "Regular demos", detail: "You see working software on a call, not a status report." },
  { term: "The code and the accounts", detail: "Repository, hosting, domain and analytics are in your name from day one." },
  { term: "Support after launch", detail: "If something we built breaks, we fix it." },
];

export function WhatYouGet() {
  return (
    <Section labelledBy="get-heading" space="loose">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-sm text-muted">What you get</p>
          <h2 id="get-heading" className="mt-4 text-4xl leading-[1.05] font-semibold sm:text-5xl">
            No surprises along the way.
          </h2>
          <ColorStrip count={points.length} className="mt-10 max-w-sm" />
        </div>
        <dl className="lg:col-span-6 lg:col-start-7">
          {points.map((p) => (
            <div key={p.term} className="grid gap-2 border-t border-border py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
              <dt className="font-semibold">{p.term}</dt>
              <dd className="text-muted">{p.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

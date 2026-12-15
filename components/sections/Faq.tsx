import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqJsonLd } from "@/lib/seo";
import type { Faq as FaqItem } from "@/lib/services";

type Props = { faqs: FaqItem[]; title?: string; index?: string };

/** Native <details> list (works without JS) with FAQPage structured data. */
export function Faq({ faqs, title = "Questions we get asked", index }: Props) {
  return (
    <Section labelledBy="faq-heading" rule>
      <JsonLd data={faqJsonLd(faqs)} />
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-mono text-sm text-muted">{index ? `${index} / FAQ` : "FAQ"}</p>
          <h2 id="faq-heading" className="mt-4 text-3xl leading-tight font-semibold sm:text-4xl">
            {title}
          </h2>
        </div>
        <div className="border-b border-border lg:col-span-7 lg:col-start-6">
          {faqs.map((faq) => (
            <details key={faq.question} className="group border-t border-border">
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
                <h3 className="font-sans text-lg font-medium tracking-normal">{faq.question}</h3>
                <span aria-hidden className="font-mono text-xl text-muted group-open:hidden">+</span>
                <span aria-hidden className="hidden font-mono text-xl text-muted group-open:inline">−</span>
              </summary>
              <p className="-mt-2 max-w-2xl pb-6 text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

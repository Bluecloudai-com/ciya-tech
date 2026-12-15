import { Section } from "@/components/ui/Section";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { siteConfig } from "@/src/config/site";

/** One large pull quote. Shows the first testimonial in the config. */
export function Testimonial({ index }: { index?: string }) {
  const t = siteConfig.testimonials[0];
  if (!t) return null;

  return (
    <Section labelledBy="quote-heading" space="tight">
      <div className="grid gap-8 lg:grid-cols-12">
        <h2 id="quote-heading" className="font-mono text-sm font-normal tracking-normal text-muted lg:col-span-3 lg:pt-3">
          {index ? `${index} / ` : ""}From a client
        </h2>
        <figure className="lg:col-span-9">
          <blockquote className="max-w-4xl font-display text-3xl leading-snug font-medium text-balance sm:text-4xl">
            &ldquo;{t.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-8 flex flex-wrap items-center gap-4 text-sm">
            <span>
              <span className="font-semibold">{t.name}</span>
              <span className="text-muted">, {t.role}</span>
            </span>
            {t.placeholder && <PlaceholderBadge className="text-muted" />}
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}

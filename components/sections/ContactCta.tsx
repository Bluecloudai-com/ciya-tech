import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

type Props = { title?: string };

/** Closing call to action: large type on the page background, set off by a rule. */
export function ContactCta({ title = "Tell us what you're building." }: Props) {
  return (
    <section aria-labelledby="cta-heading" className="py-28 sm:py-36">
      <Container className="grid gap-10 border-t border-foreground pt-16 lg:grid-cols-12 lg:items-end">
        <h2
          id="cta-heading"
          className="text-5xl leading-[0.95] font-semibold tracking-[-0.03em] text-balance sm:text-7xl lg:col-span-8"
        >
          {title}
        </h2>
        <div className="lg:col-span-4">
          <p className="text-lg text-muted">
            Send a few lines about the project. We reply within two business days with questions and next steps.
          </p>
          <ButtonLink href="/contact" className="mt-8">
            Contact us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

import { Container } from "@/components/ui/Container";
import { ColorStrip } from "@/components/ui/ColorStrip";
import { TextLink } from "@/components/ui/TextLink";
import { palette } from "@/lib/palette";

const block = "bg-foreground/10";

/**
 * Placeholder with the same shape and spacing as PageHero, shown for the brief
 * moment a page streams in. Matching sizes avoid layout shift.
 */
export function PageHeroSkeleton({ back }: { back?: { href: string; label: string } }) {
  return (
    <section className="pt-16 sm:pt-24">
      <Container className="grid gap-14 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          {back && (
            <TextLink href={back.href} direction="back" className="mb-8">
              {back.label}
            </TextLink>
          )}
          <div role="status" aria-busy="true" className="motion-safe:animate-pulse">
            <span className="sr-only">Loading…</span>
            <div aria-hidden>
              <div className={`h-5 w-40 ${block}`} />
              <div className={`mt-6 h-12 w-11/12 sm:h-16 ${block}`} />
              <div className={`mt-3 h-12 w-3/4 sm:h-16 ${block}`} />
              <div className={`mt-3 h-12 w-1/2 sm:h-16 ${block}`} />
              <div className={`mt-8 h-5 w-full max-w-xl ${block}`} />
              <div className={`mt-2 h-5 w-4/5 max-w-xl ${block}`} />
              <div className={`mt-10 h-12 w-36 ${block}`} />
            </div>
          </div>
        </div>
        <div aria-hidden className={`aspect-[4/3] lg:col-span-5 lg:col-start-8 ${block}`} />
      </Container>
      <ColorStrip count={palette.length} className="mt-20 sm:mt-28" />
    </section>
  );
}

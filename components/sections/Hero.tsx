import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";
import { siteConfig } from "@/src/config/site";
import { HeroTerminal } from "./HeroTerminal";

export function Hero() {
  return (
    <section className="pt-16 sm:pt-24">
      <Container>
        <p className="font-mono text-sm text-muted">Web, mobile, SEO and AI studio</p>
        <h1 className="mt-6 max-w-[14ch] text-[clamp(3rem,8.5vw,8.5rem)] leading-[0.92] font-semibold tracking-[-0.04em]">
We turn complex ideas into powerful, scalable software.</h1>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="max-w-md text-lg text-muted">
              We agree the scope in writing before we start and show you working progress as we go. We also build
              web apps, mobile apps and AI tools, and we stick around after launch.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <ButtonLink href="/contact">Contact us</ButtonLink>
              {siteConfig.features.portfolio ? (
                <TextLink href="/portfolio">See our work</TextLink>
              ) : (
                <TextLink href="/process">See how we work</TextLink>
              )}
            </div>
          </div>
          {/* Overlaps into the next section on large screens. */}
          <div className="relative z-10 lg:col-span-6 lg:col-start-7 lg:-mb-28">
            <HeroTerminal />
          </div>
        </div>
      </Container>
    </section>
  );
}

import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { mainNav } from "@/lib/navigation";
import { NavLinks } from "./NavLinks";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <Container className="relative flex h-16 items-center justify-between gap-4">
        <Logo priority />
        <nav aria-label="Main" className="hidden md:block">
          <NavLinks items={mainNav} />
        </nav>
        <div className="flex items-center gap-2">
          {/* Wrapper controls visibility; the button's own display class would override "hidden". */}
          <div className="hidden sm:block">
            <ButtonLink href="/contact" className="py-2.5">
              Contact us
            </ButtonLink>
          </div>
          <MobileMenu items={mainNav} />
        </div>
      </Container>
      {/* Content fades out as it scrolls up under the nav. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-full h-12 bg-linear-to-b from-background to-transparent"
      />
    </header>
  );
}

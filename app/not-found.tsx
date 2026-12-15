import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <Container className="py-28 sm:py-40">
      <p className="font-mono text-sm text-muted">404</p>
      <h1 className="mt-6 max-w-[16ch] text-5xl leading-[0.95] font-semibold tracking-[-0.035em] sm:text-7xl">
        There&rsquo;s no page at this address.
      </h1>
      <p className="mt-8 max-w-md text-lg text-muted">The link may be old, or the page may have moved.</p>
      <div className="mt-10 flex flex-wrap items-center gap-8">
        <ButtonLink href="/">Go to the home page</ButtonLink>
        <TextLink href="/contact">Contact us</TextLink>
      </div>
    </Container>
  );
}

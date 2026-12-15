import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { ColorStrip } from "@/components/ui/ColorStrip";
import { TextLink } from "@/components/ui/TextLink";
import { palette } from "@/lib/palette";
import { cn } from "@/lib/utils";

type Props = {
  label: string;
  title: string;
  intro?: string;
  /** Extra content under the intro, e.g. a button. */
  children?: ReactNode;
  /** Optional right-hand visual; the text takes the left columns when present. */
  aside?: ReactNode;
  /** Optional link back to a parent page, shown above the label. */
  back?: { href: string; label: string };
};

/** Top of every inner page. Holds the page's only h1. */
export function PageHero({ label, title, intro, children, aside, back }: Props) {
  const split = aside != null;
  return (
    <section className="pt-16 sm:pt-24">
      <Container className={cn(split && "grid gap-14 lg:grid-cols-12 lg:items-center")}>
        <div className={cn(split && "lg:col-span-6")}>
          {back && (
            <TextLink href={back.href} direction="back" className="mb-8">
              {back.label}
            </TextLink>
          )}
          <p className="font-mono text-sm text-muted">{label}</p>
          <h1 className="mt-6 max-w-[18ch] text-5xl leading-[0.95] font-semibold tracking-[-0.035em] text-balance sm:text-7xl">
            {title}
          </h1>
          {intro && <p className="mt-8 max-w-xl text-lg text-muted">{intro}</p>}
          {children}
        </div>
        {split && <div className="lg:col-span-5 lg:col-start-8">{aside}</div>}
      </Container>
      <ColorStrip count={palette.length} className="mt-20 sm:mt-28" />
    </section>
  );
}

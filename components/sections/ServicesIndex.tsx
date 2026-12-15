import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { NumberTile } from "@/components/ui/NumberTile";
import { services } from "@/lib/services";
import { paletteAt } from "@/lib/palette";
import { cn } from "@/lib/utils";

type Props = { index?: string; className?: string };

/** Numbered list of services. The row hover is the site's one interactive flourish. */
export function ServicesIndex({ index = "01", className }: Props) {
  return (
    <Section labelledBy="services-heading" className={className}>
      <SectionHeader
        id="services-heading"
        index={index}
        label="Services"
        title="Five things we do, and do properly."
      />
      <ul className="mt-16 border-b border-border">
        {services.map((service, i) => (
          <li key={service.slug} className="border-t border-border">
            <Link
              href={`/services/${service.slug}`}
              className="group relative grid gap-3 py-8 sm:grid-cols-12 sm:items-center sm:gap-6"
            >
              <span
                aria-hidden
                className={cn(
                  "absolute top-0 left-0 h-0.5 w-0 motion-safe:transition-[width] motion-safe:duration-300 group-hover:w-full",
                  paletteAt(i).fill,
                )}
              />
              <NumberTile index={i} size="sm" className="sm:col-span-1 sm:self-center" />
              <span className="font-display text-3xl font-semibold tracking-tight motion-safe:transition-transform group-hover:translate-x-2 sm:col-span-5 sm:text-4xl lg:text-5xl">
                {service.name}
              </span>
              <span className="text-muted sm:col-span-6">{service.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

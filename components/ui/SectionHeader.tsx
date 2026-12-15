import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  /** Heading id, referenced by the section's aria-labelledby. */
  id: string;
  /** Two-digit section number, e.g. "01". */
  index?: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Set on dark sections so muted text stays readable. */
  onDark?: boolean;
  className?: string;
};

/**
 * Editorial section header: a small numbered label in the left columns and a
 * large left-aligned title spanning the rest of the 12-column grid.
 */
export function SectionHeader({ id, index, label, title, intro, onDark, className }: Props) {
  return (
    <div className={cn("grid gap-6 lg:grid-cols-12", className)}>
      <p className={cn("font-mono text-sm lg:col-span-3 lg:pt-3", onDark ? "text-brand-light/70" : "text-muted")}>
        {index && <span className={onDark ? "text-brand-light" : "text-foreground"}>{index} / </span>}
        {label}
      </p>
      <div className="lg:col-span-9">
        <h2 id={id} className="max-w-4xl text-4xl leading-[1.05] font-semibold text-balance sm:text-5xl lg:text-6xl">
          {title}
        </h2>
        {intro && (
          <p className={cn("mt-6 max-w-2xl text-lg", onDark ? "text-brand-light/80" : "text-muted")}>{intro}</p>
        )}
      </div>
    </div>
  );
}

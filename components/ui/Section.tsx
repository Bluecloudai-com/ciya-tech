import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./Container";

const spacing = {
  tight: "py-12 sm:py-16",
  normal: "py-20 sm:py-28",
  loose: "py-28 sm:py-40",
};

const tones = {
  default: "",
  surface: "bg-surface",
  // Always-dark brand section, independent of light/dark mode.
  dark: "bg-brand-dark text-brand-light",
};

type Props = {
  children: ReactNode;
  className?: string;
  id?: string;
  /** Accessible name for the section, usually the id of its heading. */
  labelledBy?: string;
  space?: keyof typeof spacing;
  tone?: keyof typeof tones;
  /** Draw a 1px rule at the top (used between adjacent same-tone sections). */
  rule?: boolean;
};

export function Section({ children, className, id, labelledBy, space = "normal", tone = "default", rule }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(spacing[space], tones[tone], rule && "border-t border-border", className)}
    >
      <Container>{children}</Container>
    </section>
  );
}

import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Props = ComponentProps<typeof Link> & {
  /** "back" puts a left arrow before the text, for returning to a parent page. */
  direction?: "forward" | "back";
};

/** Underlined text link with an arrow, for secondary actions. */
export function TextLink({ className, children, direction = "forward", ...props }: Props) {
  const back = direction === "back";
  return (
    <Link
      className={cn(
        "group inline-flex items-center gap-2 text-sm font-medium underline decoration-1 underline-offset-[6px] hover:decoration-2",
        className,
      )}
      {...props}
    >
      {back && (
        <span aria-hidden className="transition-transform group-hover:-translate-x-1">
          ←
        </span>
      )}
      {children}
      {!back && (
        <span aria-hidden className="transition-transform group-hover:translate-x-1">
          →
        </span>
      )}
    </Link>
  );
}

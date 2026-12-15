import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline";

const base =
  "inline-flex items-center justify-center gap-2 border px-6 py-3.5 text-sm font-medium transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  // Green Blue (theme.md) with a Background Light label: 5.04:1.
  // Hover inverts to the foreground colour, so it works in light and dark mode.
  primary:
    "border-primary bg-primary text-primary-foreground hover:border-foreground hover:bg-foreground hover:text-background",
  outline: "border-current bg-transparent hover:bg-foreground hover:text-background",
};

export function buttonStyles(variant: Variant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant };

export function ButtonLink({ variant = "primary", className, ...props }: ButtonLinkProps) {
  return <Link className={buttonStyles(variant, className)} {...props} />;
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant };

export function Button({ variant = "primary", className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonStyles(variant, className)} {...props} />;
}

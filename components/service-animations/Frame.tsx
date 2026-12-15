import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = { label: string; title: string; children: ReactNode; className?: string };

/**
 * Window chrome shared by the service animations. role="img" + aria-label give
 * screen readers a one-line summary and hide the moving parts.
 */
export function Frame({ label, title, children, className }: Props) {
  return (
    <div role="img" aria-label={label} className={cn("border border-foreground bg-background", className)}>
      <div className="border-b border-foreground px-4 py-2 font-mono text-xs text-muted">{title}</div>
      {children}
    </div>
  );
}

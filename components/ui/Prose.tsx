import type { ReactNode } from "react";

/** Long-form text styling for legal and policy pages. */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-2xl space-y-10 text-lg text-muted [&_a]:text-accent-text [&_a]:underline [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-foreground [&_p]:mt-3">
      {children}
    </div>
  );
}

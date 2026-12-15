import type { ReactNode } from "react";
import { AlertCircle } from "lucide-react";

type Props = {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
};

/** Label + control + error message, wired together for screen readers. */
export function FormField({ id, label, error, optional, children }: Props) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
        {optional && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        // Text stays in the foreground colour: brand red on bg-light is below
        // AA contrast for small text, so red is used for the icon/border only.
        <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm font-medium">
          <AlertCircle className="size-4 shrink-0 text-brand-red" aria-hidden />
          {error}
        </p>
      )}
    </div>
  );
}

/** Shared styles for inputs, selects and textareas. */
export const inputStyles =
  "block w-full border border-foreground/40 bg-background px-4 py-3 text-foreground placeholder:text-muted focus:border-foreground aria-invalid:border-brand-red";

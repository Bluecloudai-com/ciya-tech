import { paletteAt } from "@/lib/palette";
import { cn } from "@/lib/utils";

/** Decorative bar of theme colours, one segment per item in the list it keys. */
export function ColorStrip({ count, className }: { count: number; className?: string }) {
  return (
    <div aria-hidden className={cn("flex h-2", className)}>
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className={cn("flex-1", paletteAt(i).fill)} />
      ))}
    </div>
  );
}

import { paletteAt } from "@/lib/palette";
import { cn } from "@/lib/utils";

const sizes = {
  sm: "size-10 text-xs",
  md: "size-14 text-sm",
  lg: "size-20 text-lg sm:size-24",
};

type Props = { index: number; size?: keyof typeof sizes; className?: string };

/** Square tile in a theme colour holding a two-digit number (01, 02, …). */
export function NumberTile({ index, size = "md", className }: Props) {
  const { fill, label } = paletteAt(index);
  return (
    <span
      className={cn("flex shrink-0 items-center justify-center border border-foreground font-mono font-medium", sizes[size], fill, label, className)}
    >
      {String(index + 1).padStart(2, "0")}
    </span>
  );
}

/** Visible marker for content that must be replaced before launch. */
export function PlaceholderBadge({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-block border border-current px-2 py-0.5 font-mono text-[11px] tracking-wide uppercase ${className}`}>
      Placeholder
    </span>
  );
}

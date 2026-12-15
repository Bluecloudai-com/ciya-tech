export default function Loading() {
  return (
    <div role="status" className="flex min-h-[50vh] items-center justify-center">
      <span className="h-px w-24 animate-pulse bg-foreground motion-reduce:animate-none" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}

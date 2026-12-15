"use client";

import { cn } from "@/lib/utils";
import { Frame } from "./Frame";
import { useSequence } from "./useSequence";

const checks = ["Page speed", "Mobile layout", "Title tags", "Structured data", "Sitemap"];
const others = ["Competitor A", "Directory listing", "Competitor B"];

// Ranking of "your page" after each climb step (1-based position in the list).
const positions = [4, 3, 2, 1];
const ROW_REM = 2.75;

/** Audit checklist ticks off, then "your page" climbs the results. */
export function SeoAudit() {
  const step = useSequence(checks.length + positions.length - 1, 750);
  const fixed = Math.min(step, checks.length);
  const position = positions[Math.max(0, step - checks.length)];

  // Others fill the slots your page isn't in, keeping their relative order.
  const otherSlots = [1, 2, 3, 4].filter((p) => p !== position);

  return (
    <Frame label="Animation of an SEO audit fixing issues, then a page climbing search results" title="seo-audit">
      <div className="grid sm:grid-cols-2">
        <div className="border-b border-border p-4 sm:border-r sm:border-b-0">
          <p className="font-mono text-xs text-muted">Technical audit</p>
          <ul className="mt-3 space-y-2 text-sm">
            {checks.map((c, i) => (
              <li key={c} className="flex items-center justify-between gap-3">
                <span>{c}</span>
                <span
                  className={cn(
                    "font-mono text-xs transition-colors",
                    i < fixed ? "text-accent-text" : "text-muted",
                  )}
                >
                  {i < fixed ? "fixed" : "issue"}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4 h-1.5 bg-border">
            <div className="h-full bg-accent-text transition-all duration-500" style={{ width: `${(fixed / checks.length) * 100}%` }} />
          </div>
        </div>

        <div className="p-4">
          <p className="font-mono text-xs text-muted">Search results</p>
          <div className="relative mt-3" style={{ height: `${ROW_REM * 4}rem` }}>
            <Row label="Your page" pos={position} highlight />
            {others.map((o, i) => (
              <Row key={o} label={o} pos={otherSlots[i]} />
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

function Row({ label, pos, highlight }: { label: string; pos: number; highlight?: boolean }) {
  return (
    <div
      className={cn(
        "absolute inset-x-0 flex items-center gap-3 border-t border-border transition-[top] duration-700 ease-out",
        highlight && "z-10 border-l-2 border-l-highlight bg-background pl-2 font-medium",
      )}
      style={{ top: `${(pos - 1) * ROW_REM}rem`, height: `${ROW_REM}rem` }}
    >
      <span className="w-4 font-mono text-xs text-muted">{pos}</span>
      <span className={cn("text-sm", highlight ? "text-accent-text" : "text-muted")}>{label}</span>
    </div>
  );
}

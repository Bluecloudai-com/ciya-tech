"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { reveal, useSequence } from "./useSequence";

const k = (text: string) => <span className="text-brand-moonstone">{text}</span>;

// Lines of a booking endpoint, typed one at a time.
const code: ReactNode[] = [
  <>{k("export async function")} POST(req: Request) {"{"}</>,
  <>{"  "}{k("const")} data = bookingSchema.parse({k("await")} req.json());</>,
  <>{"  "}{k("const")} slot = {k("await")} db.slots.reserve(data);</>,
  <>{"  "}{k("await")} email.confirm(slot, data.email);</>,
  <>{"  "}{k("return")} Response.json(slot, {"{"} status: <span className="text-brand-jonquil">201</span> {"}"});</>,
  <>{"}"}</>,
];

// Terminal output once the code is written.
const output: ReactNode[] = [
  <><span className="text-brand-light/60">$</span> npm run build</>,
  <><span className="text-brand-emerald">✓</span> Compiled successfully</>,
  <><span className="text-brand-emerald">✓</span> 24 tests passed</>,
  <><span className="text-brand-light/60">POST</span> /api/bookings <span className="text-brand-emerald">201</span> 48ms</>,
];

export function CodeBuild() {
  const step = useSequence(code.length + output.length, 650);

  return (
    <div
      role="img"
      aria-label="Animation of code for a booking API being written, built and tested"
      className="border border-foreground bg-brand-dark font-mono text-[12px] leading-6 text-brand-light sm:text-[13px]"
    >
      <div className="flex gap-6 border-b border-brand-light/15 px-4 py-2 text-xs text-brand-light/70">
        <span className="text-brand-light">route.ts</span>
        <span>app/api/bookings</span>
      </div>
      <div className="overflow-x-auto p-4 whitespace-pre">
        {code.map((line, i) => (
          <div key={i} className={cn("flex gap-4", reveal(step > i))}>
            <span className="w-4 text-right text-brand-light/40 select-none">{i + 1}</span>
            <span>
              {line}
              {/* Caret on the line being typed. */}
              {i === step - 1 && step <= code.length && (
                <span className="ml-0.5 inline-block h-4 w-1.5 translate-y-0.5 animate-pulse bg-brand-light" />
              )}
            </span>
          </div>
        ))}
      </div>
      <div className="min-h-32 border-t border-brand-light/15 p-4">
        <p className="mb-1 text-xs text-brand-light/60">Terminal</p>
        {output.map((line, i) => (
          <div key={i} className={reveal(step > code.length + i)}>
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}

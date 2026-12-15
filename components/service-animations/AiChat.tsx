"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Frame } from "./Frame";
import { reveal, useSequence } from "./useSequence";

/**
 * Steps: customer asks · assistant typing · answer with source · customer
 * follows up · assistant typing · hand-off to a person.
 */
export function AiChat() {
  const step = useSequence(6, 1000, 3);

  return (
    <Frame label="Animation of a support assistant answering a customer and handing over to a person" title="support-chat">
      <div className="flex min-h-[22rem] flex-col justify-end gap-3 p-5 text-sm">
        <Bubble from="customer" show={step >= 1}>
          Can I change the delivery address on order 4471?
        </Bubble>
        {step === 2 && <Typing />}
        <Bubble from="assistant" show={step >= 3}>
          Yes, until it ships. It ships tomorrow, so you can change it under My orders.
          <span className="mt-2 block font-mono text-[11px] text-muted">Source: Help centre, &ldquo;Changing an order&rdquo;</span>
        </Bubble>
        <Bubble from="customer" show={step >= 4}>
          It won&rsquo;t let me. It says locked.
        </Bubble>
        {step === 5 && <Typing />}
        <p className={cn("border-l-2 border-highlight pl-3 font-mono text-xs text-muted", reveal(step >= 6))}>
          Passing you to a person on the support team, with this conversation attached.
        </p>
      </div>
    </Frame>
  );
}

function Bubble({ from, show, children }: { from: "customer" | "assistant"; show: boolean; children: ReactNode }) {
  if (!show) return null;
  return (
    <div
      className={cn(
        "max-w-[85%] px-4 py-3 motion-safe:animate-fade-up",
        from === "customer" ? "ml-auto bg-surface" : "border border-border",
      )}
    >
      {children}
    </div>
  );
}

function Typing() {
  return (
    <div className="flex w-14 gap-1 border border-border px-3 py-3" aria-hidden>
      {[0, 150, 300].map((d) => (
        <span key={d} className="size-1.5 animate-bounce bg-muted" style={{ animationDelay: `${d}ms` }} />
      ))}
    </div>
  );
}

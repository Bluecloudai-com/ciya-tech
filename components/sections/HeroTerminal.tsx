"use client";

import { motion, useReducedMotion } from "framer-motion";

type Line = { phase: string; task: string; state: "done" | "now" | "next" };

// An example website project plan, shown as a terminal printout.
const lines: Line[] = [
  { phase: "discover", task: "written scope", state: "done" },
  { phase: "design", task: "wireframes", state: "done" },
  { phase: "design", task: "visual design", state: "done" },
  { phase: "build", task: "sprint 1 demo", state: "now" },
  { phase: "build", task: "sprint 2 demo", state: "next" },
  { phase: "launch", task: "live + redirects", state: "next" },
];

const marks = {
  done: <span className="text-brand-emerald">✓</span>,
  now: <span className="text-highlight">●</span>,
  next: <span className="text-brand-light/50">○</span>,
};

/** Hero terminal. Lines print in on first load; static for reduced motion. */
export function HeroTerminal() {
  const reduce = useReducedMotion();

  return (
    <figure className="border border-brand-dark bg-brand-dark font-mono text-[13px] leading-7 text-brand-light sm:text-sm">
      <div className="flex justify-between border-b border-brand-light/15 px-5 py-2.5 text-xs text-brand-light/70">
        <span>~/projects/your-website</span>
        <span>zsh</span>
      </div>
      <div className="overflow-x-auto px-5 py-5">
        <p>
          <span className="text-brand-moonstone">$</span> ciya plan --type website
        </p>
        {lines.map((line, i) => (
          <motion.p
            key={line.task}
            className="grid grid-cols-[2rem_5.5rem_1fr_1rem] gap-2 whitespace-nowrap"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 + i * 0.18, duration: 0.2 }}
          >
            <span className="text-brand-light/60">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-brand-moonstone">{line.phase}</span>
            <span>{line.task}</span>
            {marks[line.state]}
          </motion.p>
        ))}
      </div>
      <figcaption className="border-t border-brand-light/15 px-5 py-2.5 text-xs text-brand-light/70">
        Example plan for a marketing site
      </figcaption>
    </figure>
  );
}

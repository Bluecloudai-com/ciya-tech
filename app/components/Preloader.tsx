"use client";

import { useEffect, useState } from "react";
import type { AnimationEvent, CSSProperties } from "react";
import styles from "./Preloader.module.css";
import { C_MARK_BANDS, C_MARK_VIEWBOX } from "./cMarkPaths";

const NAME = "CIYA";

/** How long the intro plays before the overlay starts leaving. */
const HOLD_MS = 2400;

type Phase = "intro" | "exiting" | "done";

// Lets CSS read the item's position in its sequence as var(--i) for staggering.
const indexVar = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Preloader() {
  const [phase, setPhase] = useState<Phase>("intro");
  const visible = phase !== "done";

  // Lock page scroll for as long as the overlay is in the DOM.
  useEffect(() => {
    if (!visible) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [visible]);

  // After the intro, start the exit animation. With reduced motion there is
  // no exit animation (so no animationend), so remove the overlay directly.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setPhase(reduce ? "done" : "exiting");
    }, HOLD_MS);
    return () => window.clearTimeout(timer);
  }, []);

  // Unmount once the overlay's own exit animation finishes. animationend
  // bubbles, so ignore the events from the bands and letters inside it.
  const handleAnimationEnd = (e: AnimationEvent<HTMLDivElement>) => {
    if (phase === "exiting" && e.target === e.currentTarget) setPhase("done");
  };

  if (!visible) return null;

  return (
    <div
      className={`${styles.overlay} ${phase === "exiting" ? styles.exiting : ""}`}
      onAnimationEnd={handleAnimationEnd}
      aria-hidden="true"
    >
      <div className={styles.lockup}>
        <svg className={styles.mark} viewBox={C_MARK_VIEWBOX}>
          <defs>
            <linearGradient
              id="preloader-mark-gradient"
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="0"
              x2="410"
              y2="0"
            >
              <stop offset="0" stopColor="#0A8CF2" />
              <stop offset="1" stopColor="#1EE0C6" />
            </linearGradient>
          </defs>
          {C_MARK_BANDS.map((band, i) => (
            <path
              key={band.id}
              id={band.id}
              d={band.d}
              // Normalises every band's length to 1, so dasharray/dashoffset
              // of 1 hide the full stroke without measuring getTotalLength().
              pathLength={1}
              className={styles.band}
              style={indexVar(i)}
            />
          ))}
        </svg>

        <div className={styles.wordmark}>
          <span className={styles.name}>
            {NAME.split("").map((letter, i) => (
              <span key={i} className={styles.letter} style={indexVar(i)}>
                {letter}
              </span>
            ))}
          </span>
          <span className={styles.tagline}>technologies</span>
        </div>
      </div>
    </div>
  );
}

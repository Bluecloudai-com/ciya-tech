"use client";

import { cn } from "@/lib/utils";
import { useSequence } from "./useSequence";

const slots = ["09:00", "09:30", "10:00", "11:30", "14:00"];
const PICKED = "10:00";

/**
 * Steps: 0 list · 1 finger taps 10:00 · 2 slot selected · 3 confirm pressed
 * · 4 confirmation screen · 5 reminder notification slides in.
 */
export function AppBooking() {
  const step = useSequence(5, 900, 3);
  const booked = step >= 4;

  return (
    <div className="flex justify-center">
      <div
        role="img"
        aria-label="Animation of a customer booking an appointment in a mobile app"
        className="relative w-64 overflow-hidden border-[10px] border-foreground bg-background"
      >
        {/* Push notification. */}
        <div
          className={cn(
            "absolute inset-x-2 top-2 z-20 border border-foreground bg-background px-3 py-2 text-xs transition-transform duration-500",
            step >= 5 ? "translate-y-0" : "-translate-y-24",
          )}
        >
          <p className="font-mono text-[10px] text-muted">Reminder set</p>
          <p className="font-medium">We&rsquo;ll remind you the day before.</p>
        </div>

        <div className="border-b border-border px-4 pt-6 pb-4">
          <p className="font-mono text-[11px] text-muted">Thu 14 March</p>
          <p className="mt-1 font-display text-xl font-semibold">{booked ? "You're booked" : "Pick a time"}</p>
        </div>

        <div className="relative h-[17.5rem]">
          {/* Booking list. */}
          <div className={cn("absolute inset-0 transition-opacity duration-300", booked ? "opacity-0" : "opacity-100")}>
            <ul>
              {slots.map((t) => {
                const picked = t === PICKED && step >= 2;
                return (
                  <li
                    key={t}
                    className={cn(
                      "relative flex justify-between border-b border-border px-4 py-3 text-sm transition-colors duration-300",
                      picked && "bg-highlight font-medium text-highlight-foreground",
                    )}
                  >
                    <span>{t}</span>
                    <span className="font-mono text-xs">{picked ? "selected" : "free"}</span>
                    {/* Tap ripple. */}
                    {t === PICKED && step === 1 && (
                      <span className="absolute top-1/2 left-1/2 size-8 -translate-1/2 animate-ping bg-foreground/30" />
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="p-4">
              <div
                className={cn(
                  "py-3 text-center text-sm font-medium transition-colors",
                  step >= 3 ? "bg-highlight text-highlight-foreground" : "bg-foreground text-background",
                )}
              >
                Confirm booking
              </div>
            </div>
          </div>

          {/* Confirmation screen. */}
          <div
            className={cn(
              "absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center transition-opacity duration-500",
              booked ? "opacity-100" : "opacity-0",
            )}
          >
            <span className="flex size-12 items-center justify-center border-2 border-foreground text-2xl">✓</span>
            <p className="font-display text-lg font-semibold">10:00, Thursday</p>
            <p className="text-sm text-muted">Confirmation sent by SMS and email.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

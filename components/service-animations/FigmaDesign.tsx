"use client";

import { cn } from "@/lib/utils";
import { Frame } from "./Frame";
import { reveal, useSequence } from "./useSequence";

// Each layer is drawn on the artboard in order. Positions are % of the artboard.
const layers = [
  { name: "Nav", box: "top-[6%] left-[6%] w-[88%] h-[7%]", fill: "border-b border-foreground/30" },
  { name: "Heading", box: "top-[22%] left-[6%] w-[70%] h-[9%]", fill: "bg-foreground" },
  { name: "Heading 2", box: "top-[34%] left-[6%] w-[50%] h-[9%]", fill: "bg-foreground" },
  { name: "Body text", box: "top-[48%] left-[6%] w-[60%] h-[4%]", fill: "bg-foreground/20" },
  { name: "Button", box: "top-[58%] left-[6%] w-[24%] h-[9%]", fill: "bg-highlight" },
  { name: "Cards", box: "top-[74%] left-[6%] w-[88%] h-[18%]", fill: "grid grid-cols-3 gap-2" },
];

// Where the cursor sits for each step (left %, top %), near each new layer.
const cursor = [
  [50, 50],
  [92, 12],
  [74, 30],
  [54, 42],
  [64, 52],
  [28, 66],
  [92, 92],
];

const tools = ["Move", "Frame", "Rect", "Text"];

export function FigmaDesign() {
  const step = useSequence(layers.length, 800);
  const [x, y] = cursor[step];
  // The tool in use: frame for the nav, text for headings, rectangle otherwise.
  const activeTool = step === 0 ? 0 : step === 1 ? 1 : step <= 4 ? 3 : 2;

  return (
    <Frame label="Animation of a website layout being designed in Figma, one layer at a time" title="homepage.fig">
      <div className="flex gap-1 border-b border-border px-3 py-2">
        {tools.map((tool, i) => (
          <span
            key={tool}
            className={cn(
              "px-2 py-0.5 font-mono text-[10px] transition-colors",
              i === activeTool ? "bg-foreground text-background" : "text-muted",
            )}
          >
            {tool}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-[7rem_1fr]">
        {/* Layers panel fills in as each layer is created. */}
        <ul className="space-y-1 border-r border-border p-3 font-mono text-[10px]">
          <li className="text-muted">Layers</li>
          {layers.map((layer, i) => (
            <li
              key={layer.name}
              className={cn(reveal(step > i), i === step - 1 && "bg-accent-text/10 text-accent-text")}
            >
              {layer.name}
            </li>
          ))}
        </ul>

        {/* Canvas with the artboard. */}
        <div className="bg-surface p-4">
          <div className="relative aspect-[4/3] bg-background">
            {layers.map((layer, i) => (
              <div key={layer.name} className={cn("absolute", layer.box, reveal(step > i))}>
                {layer.name === "Cards" ? (
                  <div className={layer.fill}>
                    {[0, 1, 2].map((c) => (
                      <div key={c} className="h-full min-h-10 border border-foreground/30" />
                    ))}
                  </div>
                ) : (
                  <div className={cn("h-full w-full", layer.fill)} />
                )}
                {/* Selection box with handles around the layer just drawn. */}
                {i === step - 1 && (
                  <div className="absolute -inset-1 border border-accent-text">
                    {["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((pos) => (
                      <span key={pos} className={`absolute size-1.5 border border-accent-text bg-background ${pos}`} />
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Cursor glides to the next layer. */}
            <svg
              viewBox="0 0 12 16"
              className="absolute size-4 transition-all duration-700 ease-out"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <path d="M0 0 L0 13 L3.5 9.5 L6 15 L8 14 L5.5 8.5 L10 8.5 Z" className="fill-foreground stroke-background" strokeWidth="1" />
            </svg>
          </div>
        </div>
      </div>
    </Frame>
  );
}

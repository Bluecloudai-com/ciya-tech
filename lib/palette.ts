/**
 * Theme.md accent colours, in the order numbered items use them.
 * `label` is the text colour that passes WCAG AA on that fill:
 *   Background Dark on Moonstone 8.60, Emerald 9.68, Jonquil 12.26,
 *   Giants Orange 6.37, Red 4.72; Background Light on Rebecca Purple 7.50.
 * `onDark` is for large numerals on the always-dark sections.
 */
export const palette = [
  { fill: "bg-brand-moonstone", label: "text-brand-dark", onDark: "text-brand-moonstone" },
  { fill: "bg-brand-emerald", label: "text-brand-dark", onDark: "text-brand-emerald" },
  { fill: "bg-brand-jonquil", label: "text-brand-dark", onDark: "text-brand-jonquil" },
  { fill: "bg-brand-orange", label: "text-brand-dark", onDark: "text-brand-orange" },
  { fill: "bg-brand-red", label: "text-brand-dark", onDark: "text-brand-red" },
  // Purple is too dark for text on Background Dark, so its numeral stays light there.
  { fill: "bg-brand-purple", label: "text-brand-light", onDark: "text-brand-light" },
] as const;

/** Colour for the item at `index`, cycling through the palette. */
export const paletteAt = (index: number) => palette[index % palette.length];

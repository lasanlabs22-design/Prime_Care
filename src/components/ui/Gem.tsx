import type { Icon } from "./phosphor";

export type Tone = "plum" | "rose" | "teal" | "amber" | "indigo" | "blue";

const sizes = {
  sm: { box: "h-11 w-11", glyph: "h-6 w-6" },
  md: { box: "h-16 w-16", glyph: "h-9 w-9" },
  lg: { box: "h-[5.5rem] w-[5.5rem]", glyph: "h-12 w-12" },
};

/** Two-tone icon on a soft tint of its colour (styled by ".gem" in globals.css). */
export function Gem({ icon: Glyph, tone, size = "md", className = "" }: { icon: Icon; tone: Tone; size?: keyof typeof sizes; className?: string }) {
  const s = sizes[size];
  return (
    <span className={`gem ${s.box} ${className}`} data-tone={tone} aria-hidden>
      <Glyph weight="duotone" className={s.glyph} />
    </span>
  );
}

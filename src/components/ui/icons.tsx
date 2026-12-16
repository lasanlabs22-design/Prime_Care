import type { Tone } from "./Gem";
import { BabyIcon, BandaidsIcon, BoneIcon, DropIcon, PulseIcon, type Icon } from "./phosphor";
import type { IconKey } from "@/content/departments";

export const deptIcon: Record<IconKey, Icon> = {
  women: BabyIcon,
  surgery: BandaidsIcon,
  vein: PulseIcon,
  bone: BoneIcon,
  kidney: DropIcon,
};

/** Tile colour for each department. */
export const deptGround: Record<string, string> = {
  "obstetrics-gynaecology": "linear-gradient(115deg, #a03365 0%, #d2648a 55%, #f0a5b4 100%)",
  "general-surgery": "linear-gradient(115deg, #4a1a55 0%, #7d3f92 55%, #b58ad0 100%)",
  "varicose-veins": "linear-gradient(115deg, #34408f 0%, #5a6bc0 55%, #9eaae6 100%)",
  orthopaedics: "linear-gradient(115deg, #1c5a8c 0%, #3f88bd 55%, #93c6e6 100%)",
  urology: "linear-gradient(115deg, #05595c 0%, #0f918d 55%, #6fcac2 100%)",
};

/** Icon tile tone for each department. */
export const deptTone: Record<string, Tone> = {
  "obstetrics-gynaecology": "rose",
  "general-surgery": "plum",
  "varicose-veins": "indigo",
  orthopaedics: "blue",
  urology: "teal",
};

/** Shorthand for staggered reveal delays. */
export const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

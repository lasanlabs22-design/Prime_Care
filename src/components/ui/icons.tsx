import { Activity, Baby, Bone, Droplets, Scissors, type LucideIcon } from "lucide-react";
import type { IconKey } from "@/content/departments";

export const deptIcon: Record<IconKey, LucideIcon> = {
  women: Baby,
  surgery: Scissors,
  vein: Activity,
  bone: Bone,
  kidney: Droplets,
};

/** Shorthand for staggered reveal delays. */
export const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

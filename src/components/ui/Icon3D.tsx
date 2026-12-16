import Image from "next/image";
import type { Tone } from "./Gem";

export type IconName =
  | "shield"
  | "coat"
  | "stethoscope"
  | "heart-monitor"
  | "booties"
  | "fibroids"
  | "uterus"
  | "gallbladder"
  | "mesh"
  | "leg-veins"
  | "kidney-stones"
  | "prostate"
  | "microscope";

/**
 * A 3D object standing on a soft tinted tile and rising a little above it. Give the
 * tile's size through `className` (any height and width); the object scales with it.
 */
export function Icon3D({ name, tone, className = "h-16 w-16" }: { name: IconName; tone: Tone; className?: string }) {
  return (
    <span className={`icon3d ${className}`} data-tone={tone} aria-hidden>
      <Image src={`/images/icons/${name}.webp`} alt="" width={330} height={330} sizes="140px" />
    </span>
  );
}

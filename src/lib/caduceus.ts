import { sampleLogoEven, type LogoPoints } from "./logoPoints";

/**
 * The classic winged caduceus in the logo palette; swap the file to change the look.
 * Traced from https://commons.wikimedia.org/wiki/File:Caduceus.svg (public domain).
 */
const CADUCEUS_SRC = "/brand/caduceus.png";

/**
 * Particle targets for the contact transition, sampled from the artwork. The
 * snakes sit just in front of the staff and the wings sweep gently back, so the
 * engine's sway gives the emblem some depth.
 */
export async function caduceusPoints(count: number): Promise<LogoPoints> {
  const pts = await sampleLogoEven(count, CADUCEUS_SRC, 17, 900);
  const z = new Float32Array(count);
  for (let i = 0; i < count; i++) z[i] = pts.layer[i] !== 0 ? 0.03 : -0.07 * Math.abs(pts.pos[i * 2]);
  return { ...pts, z };
}

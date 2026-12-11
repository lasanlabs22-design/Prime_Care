/**
 * Shared geometry for the Prime Care mark (units: logo radius ≈ 2.2).
 * Used by both the SVG mark and the particle intro so they match exactly.
 */
export const RING = { r: 2.2 };
export const STAFF = { bottom: -1.75, top: 1.62 };

const TAIL_Y = -1.45;
const TOP_Y = 1.22;
const TURNS = 2.25;
const COIL_R = 0.46;

export const SNAKE = {
  /** Point on the coil centre-line, t: 0 tail → 1 neck. z > 0 is in front of the staff. */
  at(t: number) {
    const a = t * TURNS * Math.PI * 2;
    // Taper the coil radius at the tail so the serpent tightens around the staff.
    const r = COIL_R * (0.55 + 0.45 * Math.min(1, t * 4));
    return { x: r * Math.sin(a), y: TAIL_Y + (TOP_Y - TAIL_Y) * t, z: r * Math.cos(a) };
  },
  /** Body thickness along the coil: fine tail, fuller towards the head. */
  thickness(t: number) {
    return 0.035 + 0.06 * Math.min(1, t * 1.6);
  },
  head: { x: 0.6, y: 1.36 },
};

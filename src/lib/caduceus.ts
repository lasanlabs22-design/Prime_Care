import { prng, type LogoPoints } from "./logoPoints";

/**
 * Winged caduceus built procedurally for the particle engine (no image needed):
 * a staff with a knob, two feathered wings, and two snakes twisting around the
 * staff as a true double helix (so they wrap the staff in 3D), heads meeting
 * beneath the wings. Output matches LogoPoints, plus real depth in `z`.
 */

type V3 = [number, number, number];
type RGB = [number, number, number];
type Part = { share: number; color: (r: () => number, p: V3) => RGB; sample: (r: () => number) => V3 };

const TAU = Math.PI * 2;
const hex = (h: string): RGB => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];
const mixRGB = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

const PURPLE = hex("#501c54");
const LILAC = hex("#9a6aa0");
const TEAL = hex("#009e9a");
const TEAL_DEEP = hex("#00706d");
const TEAL_LIGHT = hex("#38bdb8");

const gauss = (r: () => number) => (r() + r() + r() - 1.5) / 1.5;
function ball(r: () => number): V3 {
  const u = r() * 2 - 1;
  const a = r() * TAU;
  const s = Math.sqrt(1 - u * u);
  return [s * Math.cos(a), u, s * Math.sin(a)];
}

// ── Staff ──────────────────────────────────────────────────────────
const STAFF_TOP = 1.86;
const STAFF_BOTTOM = -2.0;
const KNOB = { y: 2.0, r: 0.12 };

// ── Snakes: double helix, widest near the top, tapering to the tail ─
const COIL_TOP = 1.05;
const COIL_BOTTOM = -1.7;
const TURNS = 2.3;
function coil(s: number, side: 1 | -1): V3 {
  const th = -Math.PI / 2 + s * TURNS * TAU;
  const amp = (0.62 - 0.3 * s) * (s > 0.9 ? 1 - (s - 0.9) * 7 : 1);
  return [side * amp * Math.sin(th), COIL_TOP + (COIL_BOTTOM - COIL_TOP) * s, side * amp * Math.cos(th)];
}
// Neck: from the top of the coil, up and inward to the head.
function neck(t: number, side: 1 | -1): V3 {
  const p0: V3 = [side * -0.62, COIL_TOP, 0];
  const p1: V3 = [side * -0.7, 1.36, 0.05];
  const p2: V3 = [side * -0.34, 1.36, 0.08];
  const u = 1 - t;
  return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1], u * u * p0[2] + 2 * u * t * p1[2] + t * t * p2[2]];
}

// ── Wings: leading edge (quadratic curve) with hanging feathers ────
const ROOT: [number, number] = [0.13, 1.45];
const CTRL: [number, number] = [0.9, 2.3];
const TIP: [number, number] = [2.05, 1.5];
function edge(t: number): [number, number] {
  const u = 1 - t;
  return [u * u * ROOT[0] + 2 * u * t * CTRL[0] + t * t * TIP[0], u * u * ROOT[1] + 2 * u * t * CTRL[1] + t * t * TIP[1]];
}
/** Feathers for the right wing; mirrored for the left. */
const FEATHERS = (() => {
  const out: { b: [number, number]; d: [number, number]; len: number; w: number; row: number }[] = [];
  const rows = [
    { n: 11, from: 0.08, lenMin: 0.55, lenMax: 1.2, w: 0.3, row: 0 }, // long primaries, overlapping
    { n: 9, from: 0.12, lenMin: 0.35, lenMax: 0.7, w: 0.26, row: 1 }, // coverts
  ];
  for (const r of rows) {
    for (let i = 0; i < r.n; i++) {
      const u = i / (r.n - 1);
      const b = edge(r.from + (0.97 - r.from) * u);
      // Straight down near the root, sweeping outward (+x) toward the tip.
      const ang = ((-92 - 53 * u) * Math.PI) / 180;
      const d: [number, number] = [-Math.cos(ang), Math.sin(ang)];
      const len = r.lenMin + (r.lenMax - r.lenMin) * Math.sin(Math.PI * Math.min(1, u * 0.95 + 0.05));
      out.push({ b, d, len, w: r.w, row: r.row });
    }
  }
  return out;
})();

const PARTS: Part[] = [
  // Staff
  {
    share: 0.11,
    color: (r) => mixRGB(PURPLE, LILAC, r() * 0.15),
    sample: (r) => {
      const y = STAFF_BOTTOM + (STAFF_TOP - STAFF_BOTTOM) * r();
      const taper = y < -1.6 ? Math.max(0.2, (y - STAFF_BOTTOM) / 0.4) : 1;
      const a = r() * TAU;
      const rad = 0.06 * taper * Math.sqrt(r());
      return [Math.cos(a) * rad, y, Math.sin(a) * rad];
    },
  },
  // Knob
  {
    share: 0.02,
    color: () => PURPLE,
    sample: (r) => {
      const [x, y, z] = ball(r);
      const k = KNOB.r * Math.cbrt(r());
      return [x * k, KNOB.y + y * k, z * k];
    },
  },
  // Wings (both), feathers as filled tapered blades plus a leading-edge band
  {
    share: 0.46,
    color: (r, p) => mixRGB(PURPLE, LILAC, Math.min(1, Math.max(0, (2.1 - p[1]) / 1.7)) * 0.85 + r() * 0.08),
    sample: (r) => {
      const side = r() < 0.5 ? -1 : 1;
      let x: number, y: number;
      const pick = r();
      if (pick < 0.12) {
        // crisp leading edge
        const [ex, ey] = edge(r());
        x = ex + gauss(r) * 0.02;
        y = ey - Math.abs(gauss(r)) * 0.06;
      } else if (pick < 0.42) {
        // solid wing body (coverts) under the leading edge
        const t = r();
        const [ex, ey] = edge(t);
        const depth = (0.22 + 0.42 * Math.sin(Math.PI * Math.min(1, t * 1.1))) * (1 - t * 0.35);
        x = ex - 0.05 * r();
        y = ey - depth * Math.sqrt(r());
      } else {
        const f = FEATHERS[Math.floor(r() * FEATHERS.length)];
        const t = Math.sqrt(r()); // denser toward the tip of each feather
        const half = f.w * (1 - t * 0.75) * (r() * 2 - 1) * 0.5;
        // perpendicular to the feather direction
        x = f.b[0] + f.d[0] * f.len * t - f.d[1] * half;
        y = f.b[1] + f.d[1] * f.len * t + f.d[0] * half;
      }
      const z = -0.18 - 0.12 * Math.abs(x) + gauss(r) * 0.03; // wings sweep slightly back
      return [x * side, y, z];
    },
  },
  // Snake bodies
  {
    share: 0.35,
    color: (r, p) => mixRGB(TEAL_LIGHT, TEAL, Math.min(1, Math.max(0, (p[1] + 1.7) / 2.8))),
    sample: (r) => {
      const side = r() < 0.5 ? 1 : -1;
      const onNeck = r() < 0.14;
      const s = r();
      const c = onNeck ? neck(s, side) : coil(s, side);
      const thick = onNeck ? 0.075 : 0.035 + 0.045 * (1 - s);
      const [x, y, z] = ball(r);
      const k = thick * (0.75 + 0.25 * r());
      return [c[0] + x * k, c[1] + y * k, c[2] + z * k];
    },
  },
  // Snake heads, facing each other under the wings
  {
    share: 0.04,
    color: () => TEAL_DEEP,
    sample: (r) => {
      const side = r() < 0.5 ? 1 : -1;
      const [x, y, z] = ball(r);
      const k = Math.cbrt(r());
      return [side * -0.24 + x * 0.14 * k, 1.37 + y * 0.075 * k, 0.08 + z * 0.08 * k];
    },
  },
];

let cache: { count: number; pts: LogoPoints } | null = null;

export function caduceusPoints(count: number): LogoPoints {
  if (cache && cache.count === count) return cache.pts;
  const rand = prng(17);
  const raw = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  let i = 0;
  for (const part of PARTS) {
    const n = part === PARTS[PARTS.length - 1] ? count - i : Math.round(count * part.share);
    for (let k = 0; k < n && i < count; k++, i++) {
      const p = part.sample(rand);
      raw.set(p, i * 3);
      col.set(part.color(rand, p), i * 3);
    }
  }
  // Normalise: logo is 2 units tall, centred.
  let minY = Infinity, maxY = -Infinity, maxX = 0;
  for (let j = 0; j < count; j++) {
    minY = Math.min(minY, raw[j * 3 + 1]);
    maxY = Math.max(maxY, raw[j * 3 + 1]);
    maxX = Math.max(maxX, Math.abs(raw[j * 3]));
  }
  const s = 2 / (maxY - minY);
  const cy = (maxY + minY) / 2;
  const pos = new Float32Array(count * 2);
  const z = new Float32Array(count);
  for (let j = 0; j < count; j++) {
    pos[j * 2] = raw[j * 3] * s;
    pos[j * 2 + 1] = (raw[j * 3 + 1] - cy) * s;
    z[j] = raw[j * 3 + 2] * s;
  }
  const pts: LogoPoints = { count, aspect: maxX * s, pos, col, layer: new Float32Array(count), z };
  cache = { count, pts };
  return pts;
}

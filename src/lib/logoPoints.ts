/**
 * Samples particle targets from the Prime Care logo (browser only).
 * Coordinates are normalised so the logo is 2 units tall, centred on 0:
 *   x ∈ [-aspect, aspect], y ∈ [-1, 1] (y up).
 * Each point carries the logo's own colour, and a layer index
 * (teal C = -1, purple P = 0, pink figure = 1) used for subtle depth.
 */
export const LOGO_SRC = "/brand/primecare-mark.svg";

export type LogoPoints = {
  count: number;
  aspect: number;
  pos: Float32Array; // x, y
  col: Float32Array; // r, g, b (0..1)
  layer: Float32Array;
  /** Optional real depth (same units as pos); overrides the layer offset. */
  z?: Float32Array;
};

type Pixels = { w: number; h: number; data: Uint8ClampedArray; solid: Uint32Array };
const cache = new Map<string, Promise<Pixels>>();

function loadPixels(src: string, res = 420): Promise<Pixels> {
  const hit = cache.get(src);
  if (hit) return hit;
  const p = (async () => {
    const img = new Image();
    img.src = src;
    await img.decode();
    const aspect = img.naturalWidth / img.naturalHeight || 1;
    const h = res;
    const w = Math.round(res * aspect);
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d", { willReadFrequently: true })!;
    ctx.drawImage(img, 0, 0, w, h);
    const data = ctx.getImageData(0, 0, w, h).data;
    const idx: number[] = [];
    for (let i = 0; i < w * h; i++) if (data[i * 4 + 3] > 200) idx.push(i);
    return { w, h, data, solid: Uint32Array.from(idx) };
  })();
  cache.set(src, p);
  return p;
}

/** Deterministic PRNG so formations are identical on every load. */
export function prng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export async function sampleLogo(count: number, src = LOGO_SRC, seed = 11): Promise<LogoPoints> {
  const { w, h, data, solid } = await loadPixels(src);
  const rand = prng(seed);
  const pos = new Float32Array(count * 2);
  const col = new Float32Array(count * 3);
  const layer = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const k = solid[Math.floor(rand() * solid.length)];
    const px = k % w;
    const py = Math.floor(k / w);
    pos[i * 2] = ((px + rand()) / h) * 2 - w / h;
    pos[i * 2 + 1] = 1 - ((py + rand()) / h) * 2;
    const r = data[k * 4], g = data[k * 4 + 1], b = data[k * 4 + 2];
    col[i * 3] = r / 255;
    col[i * 3 + 1] = g / 255;
    col[i * 3 + 2] = b / 255;
    layer[i] = g > r + 40 ? -1 : r > 180 ? 1 : 0;
  }
  return { count, aspect: w / h, pos, col, layer };
}

export type EvenLogoPoints = LogoPoints & {
  /** Painted area of the logo, in the same normalised units as pos. */
  area: number;
  /** Circle enclosing the logo, for framing it inside round shapes. */
  circle: { x: number; y: number; r: number };
};

/**
 * Circle that frames the logo. The smallest enclosing circle (Badoiu-Clarkson)
 * sits left of the logo's box centre because the P is heavier than the C, so the
 * centre used is halfway between the two: balanced to the eye, nothing outside.
 */
function framingCircle({ w, h, solid }: Pixels) {
  const rim: [number, number][] = [];
  const point = (k: number): [number, number] => [(((k % w) + 0.5) / h) * 2 - w / h, 1 - ((Math.floor(k / w) + 0.5) / h) * 2];
  for (let i = 0; i < solid.length; i++) {
    const row = Math.floor(solid[i] / w);
    const first = i === 0 || Math.floor(solid[i - 1] / w) !== row;
    const last = i === solid.length - 1 || Math.floor(solid[i + 1] / w) !== row;
    if (first || last) rim.push(point(solid[i]));
  }
  let x = 0, y = 0;
  for (let step = 1; step <= 600; step++) {
    let far = rim[0];
    let r = 0;
    for (const p of rim) {
      const d = Math.hypot(p[0] - x, p[1] - y);
      if (d > r) {
        r = d;
        far = p;
      }
    }
    x += (far[0] - x) / (step + 1);
    y += (far[1] - y) / (step + 1);
  }
  x /= 2;
  y /= 2;
  return { x, y, r: Math.max(...rim.map((p) => Math.hypot(p[0] - x, p[1] - y))) };
}

/**
 * Like sampleLogo, but spreads the points evenly (R2 low-discrepancy sequence)
 * instead of at random. With no clumps or gaps, small details such as the
 * mother and baby and the plus sign stay legible at on-page sizes.
 */
export async function sampleLogoEven(count: number, src = LOGO_SRC, seed = 23, res?: number): Promise<EvenLogoPoints> {
  const pixels = await loadPixels(src, res);
  const { w, h, data, solid } = pixels;
  const rand = prng(seed);
  const pos = new Float32Array(count * 2);
  const col = new Float32Array(count * 3);
  const layer = new Float32Array(count);
  const jitter = 0.35 * Math.sqrt(solid.length / count); // a fraction of the point spacing, in pixels
  for (let i = 0, n = 1; i < count && solid.length; n++) {
    const fx = ((n * 0.7548776662466927) % 1) * w + (rand() - 0.5) * jitter;
    const fy = ((n * 0.5698402909980532) % 1) * h + (rand() - 0.5) * jitter;
    const px = Math.floor(fx);
    const py = Math.floor(fy);
    if (px < 0 || py < 0 || px >= w || py >= h) continue;
    const k = py * w + px;
    if (data[k * 4 + 3] <= 200) continue;
    pos[i * 2] = (fx / h) * 2 - w / h;
    pos[i * 2 + 1] = 1 - (fy / h) * 2;
    const r = data[k * 4], g = data[k * 4 + 1], b = data[k * 4 + 2];
    col.set([r / 255, g / 255, b / 255], i * 3);
    layer[i] = g > r + 40 ? -1 : r > 180 ? 1 : 0;
    i++;
  }
  return { count, aspect: w / h, pos, col, layer, area: (solid.length / (h * h)) * 4, circle: framingCircle(pixels) };
}

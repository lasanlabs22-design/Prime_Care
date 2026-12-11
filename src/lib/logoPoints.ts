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

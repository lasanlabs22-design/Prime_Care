import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Group,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from "three";
import { RING, SNAKE, STAFF } from "@/components/brand/geometry";

/**
 * Particle intro: one Points draw call. Each particle carries a target on the
 * Prime Care mark (ring, staff, coiled serpent) and a start in a deep cloud;
 * the shader flies them in on staggered, swirling paths, then bursts them
 * outward toward the camera on exit.
 */

const TAU = Math.PI * 2;

/** Deterministic PRNG so the formation is identical on every load. */
function mulberry(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type V3 = [number, number, number];
type Part = { share: number; tone: number; sample: (r: () => number) => V3 };

const gauss = (r: () => number) => (r() + r() + r() - 1.5) / 1.5;
function onSphere(r: () => number): V3 {
  const u = r() * 2 - 1;
  const a = r() * TAU;
  const s = Math.sqrt(1 - u * u);
  return [s * Math.cos(a), u, s * Math.sin(a)];
}

const PARTS: Part[] = [
  // Care ring, plus a faint outer halo.
  {
    share: 0.24,
    tone: 0,
    sample: (r) => {
      const a = r() * TAU;
      const rad = RING.r + gauss(r) * 0.025;
      return [Math.cos(a) * rad, Math.sin(a) * rad, gauss(r) * 0.04];
    },
  },
  {
    share: 0.05,
    tone: 0.1,
    sample: (r) => {
      const a = r() * TAU;
      const rad = RING.r + 0.24 + gauss(r) * 0.05;
      return [Math.cos(a) * rad, Math.sin(a) * rad, gauss(r) * 0.08];
    },
  },
  // Staff: a slim cylinder with a knob at the top.
  {
    share: 0.15,
    tone: 0.5,
    sample: (r) => {
      const a = r() * TAU;
      const rad = 0.055 * Math.sqrt(r());
      return [Math.cos(a) * rad, STAFF.bottom + (STAFF.top - STAFF.bottom) * r(), Math.sin(a) * rad];
    },
  },
  {
    share: 0.02,
    tone: 0.5,
    sample: (r) => {
      const [x, y, z] = onSphere(r);
      const k = 0.13 * Math.cbrt(r());
      return [x * k, STAFF.top + 0.16 + y * k, z * k];
    },
  },
  // Serpent body: a tube around the helix, fuller toward the head.
  {
    share: 0.4,
    tone: 1,
    sample: (r) => {
      const t = Math.pow(r(), 0.85);
      const c = SNAKE.at(t);
      const [x, y, z] = onSphere(r);
      const k = SNAKE.thickness(t) * (0.7 + 0.3 * r());
      return [c.x + x * k, c.y + y * k * 0.8, c.z + z * k];
    },
  },
  // Head.
  {
    share: 0.04,
    tone: 1,
    sample: (r) => {
      const [x, y, z] = onSphere(r);
      const k = Math.cbrt(r());
      const ex = x * 0.19 * k, ey = y * 0.12 * k;
      const a = 0.5; // tilt the head up and out
      return [SNAKE.head.x + ex * Math.cos(a) - ey * Math.sin(a), SNAKE.head.y + ex * Math.sin(a) + ey * Math.cos(a), z * 0.11 * k];
    },
  },
  // Ambient dust (tone -1): stays loose around the mark.
  {
    share: 0.1,
    tone: -1,
    sample: (r) => {
      const [x, y, z] = onSphere(r);
      const d = 2.6 + r() * 6;
      return [x * d * 1.6, y * d, z * d * 0.6 - 1];
    },
  },
];

function build(count: number) {
  const rand = mulberry(7);
  const target = new Float32Array(count * 3);
  const start = new Float32Array(count * 3);
  const seed = new Float32Array(count * 4);
  let i = 0;
  for (const part of PARTS) {
    const n = part === PARTS[PARTS.length - 1] ? count - i : Math.round(count * part.share);
    for (let k = 0; k < n && i < count; k++, i++) {
      const p = part.sample(rand);
      target.set(p, i * 3);
      const [sx, sy, sz] = onSphere(rand);
      const d = 7 + rand() * 11;
      start.set([sx * d * 1.4, sy * d, sz * d - 4], i * 3);
      // delay, size, phase, tone
      seed.set([rand(), 0.55 + rand() * 0.9, rand() * TAU, part.tone], i * 4);
    }
  }
  return { target, start, seed };
}

const vertex = /* glsl */ `
attribute vec3 aStart;
attribute vec4 aSeed;
uniform float uT;
uniform float uExit;
uniform float uSize;
uniform float uSweep;
uniform float uPR;
varying vec3 vCol;
varying float vA;

vec3 rotY(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z); }

void main() {
  float tone = aSeed.w;
  float ph = aSeed.z;
  vec3 target = position;
  vec3 p;
  float alpha;

  if (tone < -0.5) {
    p = target + vec3(sin(uT * 0.3 + ph), cos(uT * 0.25 + ph), sin(uT * 0.2 + ph)) * 0.35;
    alpha = 0.2 * clamp(uT * 0.7, 0.0, 1.0);
  } else {
    // Staggered flight: each particle leaves the cloud at its own moment.
    float k = clamp((uT - 0.1 - aSeed.x * 1.05) / 1.55, 0.0, 1.0);
    float e = 1.0 - pow(1.0 - k, 4.0);
    vec3 s = rotY(aStart, (1.0 - e) * 3.2);
    p = mix(s, target, e);
    p += vec3(sin(uT * 1.3 + ph), cos(uT * 1.1 + ph * 1.3), sin(uT * 0.9 + ph * 0.7)) * (1.0 - e) * 0.9;
    p += vec3(sin(uT * 1.7 + ph), cos(uT * 1.5 + ph), 0.0) * 0.01;
    alpha = mix(0.25, 0.95, e) * clamp(uT * 1.5, 0.0, 1.0);
  }

  // Exit: burst outward and toward the camera.
  float x = clamp((uExit - aSeed.x * 0.3) / 0.7, 0.0, 1.0);
  x = x * x;
  p += normalize(p + vec3(0.0001)) * x * 7.0;
  p.z += x * 7.0;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(uSize * aSeed.y * uPR * (11.0 / -mv.z), 1.0, 48.0);

  vec3 ringC = vec3(0.45, 0.64, 1.0);
  vec3 staffC = vec3(0.93, 0.96, 1.0);
  vec3 snakeC = mix(vec3(0.22, 0.86, 0.74), vec3(0.42, 0.68, 1.0), smoothstep(-1.5, 1.3, target.y));
  vec3 col = tone < 0.3 ? ringC : (tone < 0.75 ? staffC : snakeC);
  if (tone < -0.5) col = vec3(0.55, 0.7, 1.0);

  // Light sweep rising through the mark.
  float hl = tone < -0.5 ? 0.0 : exp(-pow((target.y - uSweep) * 2.4, 2.0));
  col = mix(col, vec3(1.0), hl * 0.75);
  alpha *= (1.0 + hl * 0.9) * (1.0 - x);
  if (tone > 0.05 && tone < 0.2) alpha *= 0.45;

  vCol = col;
  vA = alpha;
}
`;

const fragment = /* glsl */ `
varying vec3 vCol;
varying float vA;
void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float a = smoothstep(0.5, 0.05, d);
  gl_FragColor = vec4(vCol, vA * a);
}
`;

export type IntroHandle = { exit: () => void; dispose: () => void };

export function createIntro(canvas: HTMLCanvasElement, opts: { count: number; onAssembled: () => void }): IntroHandle {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "high-performance" });
  const pr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(pr);
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 11);

  const { target, start, seed } = build(opts.count);
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(target, 3));
  geometry.setAttribute("aStart", new BufferAttribute(start, 3));
  geometry.setAttribute("aSeed", new BufferAttribute(seed, 4));

  const material = new ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: AdditiveBlending,
    uniforms: {
      uT: { value: 0 },
      uExit: { value: 0 },
      uSize: { value: opts.count > 20000 ? 2.3 : 2.9 },
      uSweep: { value: -9 },
      uPR: { value: pr },
    },
  });

  const group = new Group();
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  group.add(points);
  scene.add(group);

  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  const onMove = (e: PointerEvent) => {
    pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
    pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
  };
  window.addEventListener("pointermove", onMove, { passive: true });

  const resize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // Fit the mark: half the screen height, never wider than ~78% of the width.
    const visH = 2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360);
    const visW = visH * camera.aspect;
    const diam = Math.min(visH * 0.5, visW * 0.74);
    group.scale.setScalar(diam / (RING.r * 2));
    group.position.y = visH * 0.06; // centre at 44% from the top, matching the iris
  };
  resize();
  window.addEventListener("resize", resize);

  const t0 = performance.now();
  let exitAt = -1;
  let assembled = false;
  let raf = 0;

  const frame = () => {
    const t = (performance.now() - t0) / 1000;
    const u = material.uniforms;
    u.uT.value = t;
    if (!assembled && t > 2.35) {
      assembled = true;
      opts.onAssembled();
    }
    // A light sweep every 2.6s once the mark has formed.
    const sweepT = t - 1.7;
    u.uSweep.value = sweepT > 0 ? -3.2 + ((sweepT % 2.6) / 1.4) * 6.4 : -9;
    if (exitAt > 0) u.uExit.value = Math.min(1.2, (t - exitAt) / 1.1);

    pointer.sx += (pointer.x - pointer.sx) * 0.05;
    pointer.sy += (pointer.y - pointer.sy) * 0.05;
    const settle = Math.min(1, t / 2.2);
    const ease = 1 - Math.pow(1 - settle, 3);
    group.rotation.y = (1 - ease) * -1.1 + Math.sin(t * 0.7) * 0.3 * ease + pointer.sx * 0.25;
    group.rotation.x = pointer.sy * 0.12;

    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return {
    exit() {
      if (exitAt < 0) exitAt = (performance.now() - t0) / 1000;
    },
    dispose() {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}

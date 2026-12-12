import { BufferAttribute, BufferGeometry, Group, NormalBlending, PerspectiveCamera, Points, Scene, ShaderMaterial, WebGLRenderer } from "three";
import { prng, type LogoPoints } from "@/lib/logoPoints";

/**
 * Particle intro: one Points draw call. Each particle's target and colour are
 * sampled from the Prime Care logo; it starts in a wide cloud, flies in on a
 * slow staggered swirl, holds, then bursts outward over the page on exit.
 */

const TAU = Math.PI * 2;
const LOGO_H = 4.4; // world height of the formed logo

function build(points: LogoPoints, dust: number) {
  const n = points.count + dust;
  const rand = prng(7);
  const target = new Float32Array(n * 3);
  const start = new Float32Array(n * 3);
  const color = new Float32Array(n * 3);
  const seed = new Float32Array(n * 4);
  const half = LOGO_H / 2;
  for (let i = 0; i < n; i++) {
    const isDust = i >= points.count;
    if (!isDust) {
      // Layers sit at slightly different depths so the sway reveals the logo's build.
      const z = points.z ? points.z[i] * half : points.layer[i] * 0.16 + (rand() - 0.5) * 0.05;
      target.set([points.pos[i * 2] * half, points.pos[i * 2 + 1] * half, z], i * 3);
      const shade = 0.94 + rand() * 0.1;
      color.set([points.col[i * 3] * shade, points.col[i * 3 + 1] * shade, points.col[i * 3 + 2] * shade], i * 3);
    } else {
      const a = rand() * TAU;
      const d = 2.8 + rand() * 6;
      target.set([Math.cos(a) * d * 1.5, Math.sin(a) * d, (rand() - 0.5) * 4 - 1], i * 3);
      const teal = rand() > 0.5;
      color.set(teal ? [0.55, 0.82, 0.8] : [0.78, 0.66, 0.8], i * 3);
    }
    const u = rand() * 2 - 1;
    const t = rand() * TAU;
    const s = Math.sqrt(1 - u * u);
    const dist = 8 + rand() * 12;
    start.set([s * Math.cos(t) * dist * 1.5, u * dist, s * Math.sin(t) * dist - 5], i * 3);
    // delay, size, phase, kind (0 logo, 1 dust)
    seed.set([rand(), 0.7 + rand() * 0.6, rand() * TAU, isDust ? 1 : 0], i * 4);
  }
  return { target, start, color, seed };
}

const vertex = /* glsl */ `
attribute vec3 aStart;
attribute vec3 aColor;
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
  float ph = aSeed.z;
  bool dust = aSeed.w > 0.5;
  vec3 target = position;
  vec3 p;
  float alpha;

  if (dust) {
    p = target + vec3(sin(uT * 0.25 + ph), cos(uT * 0.2 + ph), 0.0) * 0.4;
    alpha = 0.55 * clamp(uT * 0.5, 0.0, 1.0);
  } else {
    // Slow, staggered flight: each particle leaves the cloud at its own moment.
    float k = clamp((uT - 0.2 - aSeed.x * 1.7) / 2.4, 0.0, 1.0);
    float e = 1.0 - pow(1.0 - k, 4.0);
    vec3 s = rotY(aStart, (1.0 - e) * 3.6);
    p = mix(s, target, e);
    p += vec3(sin(uT * 0.9 + ph), cos(uT * 0.8 + ph * 1.3), sin(uT * 0.7 + ph * 0.7)) * (1.0 - e) * 1.1;
    p += vec3(sin(uT * 1.4 + ph), cos(uT * 1.2 + ph), 0.0) * 0.008;
    alpha = mix(0.35, 1.0, e) * clamp(uT * 1.2, 0.0, 1.0);
  }

  // Exit: burst outward and toward the camera, fading as they go.
  float x = clamp((uExit - aSeed.x * 0.35) / 0.65, 0.0, 1.0);
  x = x * x;
  vec3 dir = normalize(vec3(target.xy, 0.0) + vec3(0.0001, 0.0001, 0.0)) ;
  p += dir * x * 9.0;
  p.z += x * 6.0;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(uSize * aSeed.y * uPR * (11.0 / -mv.z), 1.0, 40.0);

  // Soft light sweep rising through the logo.
  float hl = dust ? 0.0 : exp(-pow((target.y - uSweep) * 2.2, 2.0));
  vCol = mix(aColor, vec3(1.0), hl * 0.35);
  vA = alpha * (1.0 - x);
}
`;

const fragment = /* glsl */ `
varying vec3 vCol;
varying float vA;
void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float a = smoothstep(0.5, 0.32, d);
  gl_FragColor = vec4(vCol, vA * a);
}
`;

export type IntroHandle = { exit: () => void; dispose: () => void };

export const ASSEMBLED_AT = 3.9; // seconds: most particles are home

type Opts = {
  points: LogoPoints;
  onAssembled: () => void;
  /** Timeline speed multiplier (2 = forms twice as fast). */
  speed?: number;
  /** Formed height as a fraction of the screen height. */
  fit?: number;
  /** Particle size multiplier (smaller = finer detail). */
  size?: number;
  /** Vertical offset of the centre, as a fraction of screen height (up). */
  lift?: number;
};

export function createIntro(canvas: HTMLCanvasElement, opts: Opts): IntroHandle {
  const speed = opts.speed ?? 1;
  const fit = opts.fit ?? 0.58;
  const lift = opts.lift ?? 0.08;
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "high-performance" });
  const pr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(pr);
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 11);

  const dust = Math.round(opts.points.count * 0.06);
  const { target, start, color, seed } = build(opts.points, dust);
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(target, 3));
  geometry.setAttribute("aStart", new BufferAttribute(start, 3));
  geometry.setAttribute("aColor", new BufferAttribute(color, 3));
  geometry.setAttribute("aSeed", new BufferAttribute(seed, 4));

  const material = new ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: NormalBlending,
    uniforms: {
      uT: { value: 0 },
      uExit: { value: 0 },
      uSize: { value: 3.1 },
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
    // Big logo: ~58% of the screen height, never wider than ~70% of the width.
    const visH = 2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360);
    const visW = visH * camera.aspect;
    const logoW = LOGO_H * opts.points.aspect;
    const scale = Math.min((visH * fit) / LOGO_H, (visW * 0.7) / logoW);
    group.scale.setScalar(scale);
    group.position.y = visH * lift; // centre above the middle, leaving room for the name
    material.uniforms.uSize.value = Math.max(2.4, Math.min(3.4, 3.1 * scale)) * (opts.size ?? 1);
  };
  resize();
  window.addEventListener("resize", resize);

  const t0 = performance.now();
  let exitAt = -1;
  let assembled = false;
  let raf = 0;

  const frame = () => {
    const real = (performance.now() - t0) / 1000;
    const t = real * speed;
    const u = material.uniforms;
    u.uT.value = t;
    if (!assembled && t > ASSEMBLED_AT) {
      assembled = true;
      opts.onAssembled();
    }
    const sweepT = t - ASSEMBLED_AT + 0.4;
    u.uSweep.value = sweepT > 0 ? -3.2 + ((sweepT % 3.2) / 1.8) * 6.4 : -9;
    if (exitAt > 0) u.uExit.value = Math.min(1.2, (real - exitAt) / 1.3);

    pointer.sx += (pointer.x - pointer.sx) * 0.04;
    pointer.sy += (pointer.y - pointer.sy) * 0.04;
    const settle = Math.min(1, t / 4);
    const ease = 1 - Math.pow(1 - settle, 3);
    group.rotation.y = (1 - ease) * -0.9 + Math.sin(t * 0.55) * 0.16 * ease + pointer.sx * 0.15;
    group.rotation.x = pointer.sy * 0.08;

    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return {
    exit() {
      if (exitAt < 0) exitAt = (performance.now() - t0) / 1000; // real seconds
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

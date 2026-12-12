"use client";

import { useEffect, useRef } from "react";
import { prng, sampleLogoEven, type EvenLogoPoints } from "@/lib/logoPoints";

/** Resolves once the opening intro has handed over to the page. */
function afterIntro() {
  const root = document.documentElement;
  if (root.dataset.intro !== "play") return Promise.resolve();
  return new Promise<void>((resolve) => {
    const mo = new MutationObserver(() => {
      if (root.dataset.intro !== "play") {
        mo.disconnect();
        resolve();
      }
    });
    mo.observe(root, { attributes: true, attributeFilter: ["data-intro"] });
  });
}

type Props = {
  className?: string;
  /** Particle count on desktop (reduced on small screens). */
  count?: number;
  /** "brand" keeps the logo's own colours; a #rrggbb colour tints every particle. */
  tint?: "brand" | `#${string}`;
  /**
   * What `fit` measures. "height": the logo's height against the canvas height.
   * "circle": the logo's enclosing circle against the canvas's shorter side, and
   * that circle is what gets centred. Use it inside round shapes.
   */
  frame?: "height" | "circle";
  fit?: number;
  /** Logo centre as fractions of the canvas box. */
  cx?: number;
  cy?: number;
  /** Share of the logo the particles paint; sets their size for any logo size. */
  coverage?: number;
  opacity?: number;
  interactive?: boolean;
};

const BRAND = { teal: "#009E9A", purple: "#501C54", pink: "#E87576" };
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

const FORMED_AT = 3.2; // seconds: every particle is home

const vertex = /* glsl */ `
attribute vec2 aHome;
attribute vec2 aStart;
attribute vec3 aColor;
attribute vec3 aSeed; // delay, size, phase
attribute vec2 aPush; // pointer displacement, CSS px
uniform vec2 uRes;
uniform vec2 uCentre;
uniform float uHalf;
uniform float uSpread;
uniform float uDot;
uniform float uPR;
uniform float uT;
uniform float uSweep;
varying vec4 vCol;

void main() {
  // Same motion as the intro: staggered departure, swirling flight, soft landing.
  float k = clamp((uT - 0.1 - aSeed.x * 1.1) / 2.0, 0.0, 1.0);
  float e = 1.0 - pow(1.0 - k, 4.0);
  float a = (1.0 - e) * 2.4;
  mat2 swirl = mat2(cos(a), sin(a), -sin(a), cos(a));
  vec2 home = vec2(aHome.x, -aHome.y) * uHalf;
  vec2 p = mix(swirl * aStart * uSpread, home, e);
  p += vec2(sin(uT * 1.4 + aSeed.z), cos(uT * 1.2 + aSeed.z)) * uHalf * 0.0035;
  p += uCentre + aPush;

  gl_Position = vec4(p.x / uRes.x * 2.0 - 1.0, 1.0 - p.y / uRes.y * 2.0, 0.0, 1.0);
  gl_PointSize = max(1.0, uDot * aSeed.y * uPR);

  // Soft light sweep rising through the logo.
  float hl = exp(-pow((aHome.y - uSweep) * 4.8, 2.0)) * 0.3;
  vCol = vec4(mix(aColor, vec3(1.0), hl), smoothstep(0.0, 0.3, k));
}
`;

const fragment = /* glsl */ `
precision mediump float;
varying vec4 vCol;
void main() {
  float a = smoothstep(0.5, 0.32, length(gl_PointCoord - 0.5)) * vCol.a;
  gl_FragColor = vec4(vCol.rgb * a, a);
}
`;

type Cloud = { n: number; home: Float32Array; start: Float32Array; color: Float32Array; seed: Float32Array; push: Float32Array };

function buildCloud(pts: EvenLogoPoints, tint: string): Cloud {
  const n = pts.count;
  const rand = prng(5);
  const start = new Float32Array(n * 2);
  const color = new Float32Array(n * 3);
  const seed = new Float32Array(n * 3);
  const palette = [BRAND.teal, BRAND.purple, BRAND.pink].map((c) => rgb(tint === "brand" ? c : tint));
  for (let i = 0; i < n; i++) {
    const a = rand() * Math.PI * 2;
    const d = 0.55 + rand() * 0.45;
    start.set([Math.cos(a) * d, Math.sin(a) * d], i * 2);
    const shade = tint === "brand" ? 0.94 + rand() * 0.1 : 1;
    color.set(palette[pts.layer[i] + 1].map((v) => v * shade), i * 3);
    seed.set([rand(), 0.8 + rand() * 0.4, rand() * Math.PI * 2], i * 3);
  }
  return { n, home: pts.pos, start, color, seed, push: new Float32Array(n * 2) };
}

type View = { W: number; H: number; dpr: number; half: number; x: number; y: number; dot: number };
type Renderer = { draw: (v: View, t: number, sweep: number, pushed: boolean) => void; dispose: () => void };

function createRenderer(canvas: HTMLCanvasElement, cloud: Cloud): Renderer | null {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, depth: false });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  const attribute = (name: string, data: Float32Array, size: number, usage: number) => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, usage);
    const loc = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    return buffer;
  };
  // aPush goes last so its buffer stays bound for the per-frame updates.
  const buffers = [
    attribute("aHome", cloud.home, 2, gl.STATIC_DRAW),
    attribute("aStart", cloud.start, 2, gl.STATIC_DRAW),
    attribute("aColor", cloud.color, 3, gl.STATIC_DRAW),
    attribute("aSeed", cloud.seed, 3, gl.STATIC_DRAW),
    attribute("aPush", cloud.push, 2, gl.DYNAMIC_DRAW),
  ];
  const u = (name: string) => gl.getUniformLocation(program, name);
  const loc = {
    res: u("uRes"), centre: u("uCentre"), half: u("uHalf"), spread: u("uSpread"),
    dot: u("uDot"), pr: u("uPR"), t: u("uT"), sweep: u("uSweep"),
  };

  return {
    draw(v, t, sweep, pushed) {
      if (pushed) gl.bufferSubData(gl.ARRAY_BUFFER, 0, cloud.push);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(loc.res, v.W, v.H);
      gl.uniform2f(loc.centre, v.x, v.y);
      gl.uniform1f(loc.half, v.half);
      gl.uniform1f(loc.spread, Math.min(v.W, v.H) * 0.48);
      gl.uniform1f(loc.dot, v.dot);
      gl.uniform1f(loc.pr, v.dpr);
      gl.uniform1f(loc.t, t);
      gl.uniform1f(loc.sweep, sweep);
      gl.drawArrays(gl.POINTS, 0, cloud.n);
    },
    dispose() {
      buffers.forEach((b) => gl.deleteBuffer(b));
      gl.deleteProgram(program);
    },
  };
}

/** Without WebGL: the formed logo, drawn still. */
function createStillRenderer(canvas: HTMLCanvasElement, cloud: Cloud): Renderer | null {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  return {
    draw(v) {
      ctx.setTransform(v.dpr, 0, 0, v.dpr, 0, 0);
      ctx.clearRect(0, 0, v.W, v.H);
      for (let i = 0; i < cloud.n; i++) {
        const [r, g, b] = [0, 1, 2].map((c) => Math.round(Math.min(1, cloud.color[i * 3 + c]) * 255));
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.beginPath();
        ctx.arc(v.x + cloud.home[i * 2] * v.half, v.y - cloud.home[i * 2 + 1] * v.half, v.dot / 2, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    dispose() {},
  };
}

/**
 * The Prime Care logo in particles, matching the opening intro: a dense, fine
 * point cloud that swirls in when the canvas scrolls into view, breathes gently
 * and parts around the pointer. Pauses off-screen; static for reduced motion.
 */
export function ParticleLogo({
  className = "",
  count = 9000,
  tint = "brand",
  frame = "height",
  fit = 0.8,
  cx = 0.5,
  cy = 0.5,
  coverage = 0.9,
  opacity = 1,
  interactive = true,
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = window.innerWidth < 768 ? Math.round(count * 0.6) : count;

    let disposed = false;
    let visible = false;
    let raf = 0;
    let last = 0;
    let t = reduced ? FORMED_AT : 0;
    let still = reduced;
    let pts: EvenLogoPoints | null = null;
    let cloud: Cloud | null = null;
    let renderer: Renderer | null = null;
    let velocity = new Float32Array(0);
    let moving = false; // some particles are still displaced by the pointer
    const view: View = { W: 0, H: 0, dpr: 1, half: 0, x: 0, y: 0, dot: 2 };
    const pointer = { x: -9999, y: -9999 };

    const layout = () => {
      if (!pts) return;
      // clientWidth ignores the hero's entrance transform, so the logo never drifts off-centre.
      const W = (view.W = canvas.clientWidth);
      const H = (view.H = canvas.clientHeight);
      view.dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * view.dpr);
      canvas.height = Math.round(H * view.dpr);
      if (frame === "circle") {
        view.half = (Math.min(W, H) * fit) / 2 / pts.circle.r;
        view.x = W * cx - pts.circle.x * view.half;
        view.y = H * cy + pts.circle.y * view.half;
      } else {
        view.half = Math.min(H * fit, (W * 0.92) / pts.aspect) / 2;
        view.x = W * cx;
        view.y = H * cy;
      }
      view.dot = Math.sqrt((coverage * pts.area * view.half * view.half * 4) / (Math.PI * n));
    };

    const draw = (pushed = false) => {
      const s = t - FORMED_AT;
      renderer?.draw(view, t, still || s < 0 ? -9 : -1.5 + ((s % 5) / 2.2) * 3, pushed);
    };

    /** Springs displaced particles home and pushes them away from the pointer. */
    const push = () => {
      if (!cloud) return false;
      const R = Math.min(view.W, view.H) * 0.12;
      const near = pointer.x > -R && pointer.y > -R && pointer.x < view.W + R && pointer.y < view.H + R;
      if (!near && !moving) return false;
      const { home, push: off } = cloud;
      let most = 0;
      for (let i = 0; i < n; i++) {
        const ix = i * 2, iy = ix + 1;
        let vx = velocity[ix] - off[ix] * 0.018;
        let vy = velocity[iy] - off[iy] * 0.018;
        if (near) {
          const dx = view.x + home[ix] * view.half + off[ix] - pointer.x;
          const dy = view.y - home[iy] * view.half + off[iy] - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R * R && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const f = (1 - d / R) / d;
            vx += dx * f;
            vy += dy * f;
          }
        }
        velocity[ix] = vx *= 0.86;
        velocity[iy] = vy *= 0.86;
        off[ix] += vx;
        off[iy] += vy;
        most = Math.max(most, Math.abs(off[ix]), Math.abs(off[iy]), Math.abs(vx), Math.abs(vy));
      }
      moving = most > 0.02;
      if (!moving) {
        off.fill(0);
        velocity.fill(0);
      }
      return true;
    };

    const step = (now: number) => {
      const dt = Math.min(100, now - last);
      last = now;
      t += dt / 1000;
      // Fixed 60 Hz physics steps so the springs feel the same on any display.
      let pushed = false;
      if (t > FORMED_AT) for (let k = Math.max(1, Math.round(dt / 16.7)); k > 0; k--) pushed = push() || pushed;
      draw(pushed);
      raf = requestAnimationFrame(step);
    };

    const play = () => {
      cancelAnimationFrame(raf);
      if (disposed || !visible || !renderer) return;
      if (still) return draw();
      last = performance.now();
      raf = requestAnimationFrame(step);
    };

    const start = () => {
      if (!cloud || disposed) return;
      renderer = createRenderer(canvas, cloud);
      if (!renderer) {
        renderer = createStillRenderer(canvas, cloud);
        still = true;
        t = FORMED_AT;
      }
      layout();
      play();
    };

    const ro = new ResizeObserver(() => {
      layout();
      draw(); // resizing clears the canvas
    });

    // Sampling and the GL context wait until the canvas is actually on screen.
    let requested = false;
    const io = new IntersectionObserver(
      ([e]) => {
        // First play waits until a good part is visible, so the assembly is seen.
        visible = e.isIntersecting && (requested || e.intersectionRatio >= 0.12);
        if (visible && !requested) {
          requested = true;
          sampleLogoEven(n)
            .then((p) => {
              if (disposed) return;
              pts = p;
              cloud = buildCloud(p, tint);
              velocity = new Float32Array(n * 2);
              start();
              ro.observe(canvas);
            })
            .catch(() => {}); // decorative: leave the canvas empty
        } else play();
      },
      { threshold: [0, 0.12] },
    );
    afterIntro().then(() => !disposed && io.observe(canvas));

    const onMove = (e: PointerEvent) => {
      if (!visible) return;
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const onLeave = () => {
      pointer.x = pointer.y = -9999;
    };
    if (interactive && !reduced && window.matchMedia("(pointer: fine)").matches) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }

    // Phones may drop the GL context in the background; rebuild when it returns.
    const onLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(raf);
      renderer = null;
    };
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", start);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      renderer?.dispose();
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", start);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [count, tint, frame, fit, cx, cy, coverage, interactive]);

  return <canvas ref={ref} aria-hidden style={{ opacity }} className={`pointer-events-none block h-full w-full ${className}`} />;
}

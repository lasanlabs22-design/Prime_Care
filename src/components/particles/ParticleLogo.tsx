"use client";

import { useEffect, useRef } from "react";
import { prng, sampleLogo } from "@/lib/logoPoints";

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
  /** Particle count on desktop (halved on small screens). */
  count?: number;
  /** "brand" keeps the logo's own colours; any CSS colour tints every particle. */
  tint?: "brand" | string;
  /** Logo height as a fraction of the canvas height. */
  fit?: number;
  /** Logo centre as fractions of the canvas box. */
  cx?: number;
  cy?: number;
  /** Particle size in CSS pixels. */
  size?: number;
  opacity?: number;
  interactive?: boolean;
};

/**
 * The Prime Care logo drawn in particles on a 2D canvas. Particles drift in and
 * assemble when the canvas scrolls into view, breathe gently, and part around
 * the pointer. Pauses off-screen; static for reduced motion.
 */
export function ParticleLogo({
  className = "",
  count = 2600,
  tint = "brand",
  fit = 0.8,
  cx = 0.5,
  cy = 0.5,
  size = 2.2,
  opacity = 1,
  interactive = true,
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = window.innerWidth < 768 ? Math.round(count * 0.55) : count;

    let disposed = false;
    let raf = 0;
    let running = false;
    let started = -1;
    let W = 0, H = 0, dpr = 1;

    // Particle state.
    let nx: Float32Array, ny: Float32Array; // normalised targets
    let x: Float32Array, y: Float32Array, vx: Float32Array, vy: Float32Array;
    let tx: Float32Array, ty: Float32Array, delay: Float32Array, phase: Float32Array;
    let buckets: { color: string; idx: Uint32Array }[] = [];
    let aspect = 1;
    const pointer = { x: -9999, y: -9999 };

    const layout = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width;
      H = r.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      if (!nx) return;
      const logoH = Math.min(H * fit, (W * 0.92) / aspect);
      const half = logoH / 2;
      for (let i = 0; i < n; i++) {
        tx[i] = W * cx + nx[i] * half;
        ty[i] = H * cy - ny[i] * half;
      }
    };

    const scatter = (rand: () => number) => {
      for (let i = 0; i < n; i++) {
        const a = rand() * Math.PI * 2;
        const d = Math.max(W, H) * (0.45 + rand() * 0.5);
        x[i] = W * cx + Math.cos(a) * d;
        y[i] = H * cy + Math.sin(a) * d;
        vx[i] = vy[i] = 0;
      }
    };

    const draw = (t: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = opacity;
      const s = size;
      for (const b of buckets) {
        ctx.fillStyle = b.color;
        ctx.beginPath();
        for (const i of b.idx) {
          ctx.moveTo(x[i] + s, y[i]);
          ctx.arc(x[i], y[i], s * (0.75 + 0.25 * Math.sin(t * 1.3 + phase[i])), 0, Math.PI * 2);
        }
        ctx.fill();
      }
    };

    let last = -1;
    const step = (now: number) => {
      if (started < 0) started = last = now;
      const t = (now - started) / 1000;
      // Fixed 60 Hz physics steps so assembly takes the same time on any device.
      const ticks = Math.min(6, Math.max(1, Math.round((now - last) / 16.7)));
      last = now;
      for (let k = 0; k < ticks; k++) physics(t);
      draw(t);
      if (running) raf = requestAnimationFrame(step);
    };

    const physics = (t: number) => {
      const R = Math.min(W, H) * 0.12;
      for (let i = 0; i < n; i++) {
        if (t < delay[i]) continue;
        // Spring toward the target with a slow breathing wobble.
        const gx = tx[i] + Math.sin(t * 0.9 + phase[i]) * 0.9;
        const gy = ty[i] + Math.cos(t * 0.8 + phase[i]) * 0.9;
        vx[i] += (gx - x[i]) * 0.018;
        vy[i] += (gy - y[i]) * 0.018;
        if (interactive) {
          const dx = x[i] - pointer.x;
          const dy = y[i] - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R * R && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const f = (1 - d / R) * 2.4;
            vx[i] += (dx / d) * f;
            vy[i] += (dy / d) * f;
          }
        }
        vx[i] *= 0.86;
        vy[i] *= 0.86;
        x[i] += vx[i];
        y[i] += vy[i];
      }
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const onLeave = () => {
      pointer.x = pointer.y = -9999;
    };

    let io: IntersectionObserver | null = null;
    const ro = new ResizeObserver(() => {
      layout();
      if (!running && nx) draw(0);
    });

    sampleLogo(n, undefined, 23).then((pts) => {
      if (disposed) return;
      aspect = pts.aspect;
      nx = new Float32Array(n);
      ny = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        nx[i] = pts.pos[i * 2];
        ny[i] = pts.pos[i * 2 + 1];
      }
      x = new Float32Array(n); y = new Float32Array(n);
      vx = new Float32Array(n); vy = new Float32Array(n);
      tx = new Float32Array(n); ty = new Float32Array(n);
      delay = new Float32Array(n); phase = new Float32Array(n);
      const rand = prng(5);
      for (let i = 0; i < n; i++) {
        delay[i] = rand() * 1.1;
        phase[i] = rand() * Math.PI * 2;
      }

      // Group particles by colour so each frame needs only a few fills.
      const groups = new Map<string, number[]>();
      for (let i = 0; i < n; i++) {
        let key: string;
        if (tint !== "brand") key = tint;
        else {
          const r = pts.col[i * 3], g = pts.col[i * 3 + 1];
          key = g > r + 0.15 ? "#009E9A" : r > 0.7 ? "#E87576" : "#501C54";
        }
        const arr = groups.get(key) ?? [];
        arr.push(i);
        groups.set(key, arr);
      }
      buckets = [...groups].map(([color, idx]) => ({ color, idx: Uint32Array.from(idx) }));

      layout();
      ro.observe(canvas);

      if (reduced) {
        x.set(tx);
        y.set(ty);
        draw(0);
        return;
      }
      scatter(rand);
      io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting && !running) {
          running = true;
          last = performance.now();
          raf = requestAnimationFrame(step);
        } else if (!e.isIntersecting && running) {
          running = false;
          cancelAnimationFrame(raf);
        }
      });
      afterIntro().then(() => !disposed && io?.observe(canvas));
      if (interactive && window.matchMedia("(pointer: fine)").matches) {
        window.addEventListener("pointermove", onMove, { passive: true });
        document.documentElement.addEventListener("pointerleave", onLeave);
      }
    });

    return () => {
      disposed = true;
      running = false;
      cancelAnimationFrame(raf);
      io?.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [count, tint, fit, cx, cy, size, opacity, interactive]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none block h-full w-full ${className}`} />;
}

"use client";

import { useEffect, useRef, useState } from "react";
import { Mark } from "@/components/brand/Mark";
import type { IntroHandle } from "./engine";

const HOLD_MS = 1700; // how long the formed mark is held before the iris opens
const LEAVE_MS = 1500;
const FAILSAFE_MS = 9000;

/**
 * Opening sequence. The boot script in <head> decides whether it plays
 * (first visit this session, motion allowed); CSS keeps it hidden otherwise,
 * so the overlay is server-rendered without flashing the page underneath.
 */
export function IntroLoader() {
  const overlay = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const [fallback, setFallback] = useState(false);
  const exitRef = useRef<() => void>(() => {});

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== "play") return;

    let handle: IntroHandle | null = null;
    let disposed = false;
    let left = false;
    const timers: number[] = [];
    const started = performance.now();

    const showWord = () => overlay.current?.classList.add("show-word");

    const leave = () => {
      if (left) return;
      left = true;
      window.removeEventListener("keydown", onKey);
      handle?.exit();
      timers.push(
        window.setTimeout(() => {
          root.dataset.intro = "leaving";
        }, 280),
        window.setTimeout(() => {
          root.dataset.intro = "done";
          try {
            sessionStorage.setItem("pc-intro", "1");
          } catch {}
          handle?.dispose();
          handle = null;
        }, 280 + LEAVE_MS),
      );
    };
    exitRef.current = leave;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") leave();
    };
    window.addEventListener("keydown", onKey);

    // Leave once the mark has formed and been held, and the page has loaded.
    let formed = false;
    let held = false;
    let loaded = document.readyState === "complete";
    const maybeLeave = () => held && loaded && leave();
    const onFormed = () => {
      formed = true;
      showWord();
      timers.push(
        window.setTimeout(() => {
          held = true;
          maybeLeave();
        }, HOLD_MS),
      );
    };
    const onLoad = () => {
      loaded = true;
      maybeLeave();
    };
    if (!loaded) window.addEventListener("load", onLoad, { once: true });
    // Never hold visitors hostage to a slow device or asset.
    timers.push(window.setTimeout(leave, FAILSAFE_MS));

    // Counter: creeps toward 92 while particles fly, completes when the mark forms.
    let shown = 0;
    let raf = 0;
    const tick = () => {
      const target = formed ? 100 : Math.min(92, ((performance.now() - started) / 2600) * 92);
      shown += (target - shown) * 0.12;
      if (counter.current) counter.current.textContent = String(Math.round(shown)).padStart(3, "0");
      if (shown < 99.5) raf = requestAnimationFrame(tick);
      else if (counter.current) counter.current.textContent = "100";
    };
    raf = requestAnimationFrame(tick);

    const startFallback = () => {
      setFallback(true);
      timers.push(window.setTimeout(onFormed, 1600));
    };

    const probe = document.createElement("canvas");
    const hasGL = !!(probe.getContext("webgl2") || probe.getContext("webgl"));
    if (!hasGL || !canvas.current) {
      startFallback();
    } else {
      import("./engine")
        .then(({ createIntro }) => {
          if (disposed || !canvas.current) return;
          const small = window.innerWidth < 768;
          handle = createIntro(canvas.current, { count: small ? 14000 : 28000, onAssembled: onFormed });
        })
        .catch(startFallback);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.removeEventListener("load", onLoad);
      window.removeEventListener("keydown", onKey);
      handle?.dispose();
    };
  }, []);

  return (
    <div ref={overlay} className="intro" aria-hidden>
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" />

      {fallback ? (
        <div className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2">
          <Mark mono className="intro-svg h-[min(44vh,70vw)] w-[min(44vh,70vw)] text-sky-200" />
        </div>
      ) : null}

      <div className="intro-copy absolute inset-x-0 top-[72%] flex flex-col items-center px-6 text-center">
        <p className="intro-fade font-serif text-[clamp(2rem,5vw,3.6rem)] leading-none tracking-tight">
          Prime<span className="text-sky-300">Care</span>
        </p>
        <p className="intro-fade mt-3 text-[0.7rem] font-bold tracking-[0.42em] text-white/60 uppercase">
          Hospital · Tirupati
        </p>
        <p className="intro-fade mt-5 font-serif text-lg text-sky-200/90 italic">Committed to Care</p>
      </div>

      <div className="intro-copy absolute inset-x-0 bottom-0 flex items-end justify-between px-[var(--gutter)] pb-7 text-[0.7rem] font-semibold tracking-[0.2em] text-white/50 uppercase">
        <span>
          <span ref={counter} className="tabular-nums text-white/80">
            000
          </span>{" "}
          / Preparing your visit
        </span>
        <button
          type="button"
          onClick={() => exitRef.current()}
          className="pointer-events-auto rounded-full px-4 py-2 transition-colors hover:bg-white/10 hover:text-white"
          tabIndex={-1}
        >
          Skip intro
        </button>
      </div>
    </div>
  );
}

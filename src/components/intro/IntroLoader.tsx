"use client";

import { useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/brand/Logo";
import type { IntroHandle } from "./engine";

const HOLD_MS = 2000; // how long the formed logo is held before the particles leave
const LEAVE_MS = 1600;
const FAILSAFE_MS = 12000;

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
        }, 150),
        window.setTimeout(() => {
          root.dataset.intro = "done";
          try {
            sessionStorage.setItem("pc-intro", "1");
          } catch {}
          handle?.dispose();
          handle = null;
        }, 150 + LEAVE_MS),
      );
    };
    exitRef.current = leave;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") leave();
    };
    window.addEventListener("keydown", onKey);

    // Leave once the logo has formed and been held, and the page has loaded.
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
    timers.push(window.setTimeout(leave, FAILSAFE_MS));

    // Counter: creeps toward 92 while particles fly, completes when the logo forms.
    let shown = 0;
    let raf = 0;
    const tick = () => {
      const target = formed ? 100 : Math.min(92, ((performance.now() - started) / 3900) * 92);
      shown += (target - shown) * 0.1;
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
      const small = window.innerWidth < 768;
      Promise.all([import("./engine"), import("@/lib/logoPoints")])
        .then(async ([{ createIntro }, { sampleLogo }]) => {
          const points = await sampleLogo(small ? 16000 : 30000);
          if (disposed || !canvas.current) return;
          handle = createIntro(canvas.current, { points, onAssembled: onFormed });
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
      <div className="intro-bg" />
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" />

      {fallback ? (
        <div className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2">
          <LogoMark className="intro-logo-fallback h-[min(50vh,64vw)] w-auto" />
        </div>
      ) : null}

      <div className="intro-copy absolute inset-x-0 top-[76%] flex flex-col items-center px-6 text-center">
        <p className="intro-fade font-head text-[clamp(1.9rem,4.4vw,3.2rem)] leading-none font-semibold tracking-tight text-brand">
          Prime Care <span className="text-accent">Hospital</span>
        </p>
        <p className="intro-fade mt-3 text-[0.72rem] font-semibold tracking-[0.4em] text-muted uppercase">Tirupati</p>
        <p className="intro-fade mt-4 font-head text-base font-medium text-rose italic">Committed to Care</p>
      </div>

      <div className="intro-copy absolute inset-x-0 bottom-0 flex items-end justify-between px-[var(--gutter)] pb-6 text-[0.7rem] font-semibold tracking-[0.2em] text-muted uppercase">
        <span>
          <span ref={counter} className="tabular-nums text-brand">
            000
          </span>{" "}
          / Preparing your visit
        </span>
        <button
          type="button"
          onClick={() => exitRef.current()}
          className="pointer-events-auto rounded-full px-4 py-2 transition-colors hover:bg-lilac hover:text-brand"
          tabIndex={-1}
        >
          Skip intro
        </button>
      </div>
    </div>
  );
}

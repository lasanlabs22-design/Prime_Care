"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { IntroHandle } from "./engine";

const TARGET = "/contact";
const SPEED = 2; // the caduceus forms in ~2s
const HOLD_MS = 900; // held on screen before the page changes
const LEAVE_MS = 1300;
const FAILSAFE_MS = 6000;

type Phase = "idle" | "in" | "out";

/**
 * "Wait and hold" transition to the contact page: particles gather into a
 * winged caduceus, hold, then the contact page opens as the particles burst
 * away. Intercepts plain clicks on links to /contact (not /contact#book, so
 * the Book Appointment buttons stay instant).
 */
export function ContactTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const [formed, setFormed] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const handle = useRef<IntroHandle | null>(null);
  const timers = useRef<number[]>([]);
  const navigated = useRef(false);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const finish = useCallback(() => {
    setPhase("out");
    handle.current?.exit();
    timers.current.push(
      window.setTimeout(() => {
        handle.current?.dispose();
        handle.current = null;
        setPhase("idle");
        setFormed(false);
        document.body.style.overflow = "";
      }, LEAVE_MS),
    );
  }, []);

  const go = useCallback(() => {
    if (navigated.current) return;
    navigated.current = true;
    router.push(TARGET);
  }, [router]);

  // Intercept clicks on links to the contact page.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || (a.target && a.target !== "_self")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname !== TARGET || url.hash) return;
      if (location.pathname === TARGET) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (document.documentElement.dataset.intro === "play") return;
      e.preventDefault();
      navigated.current = false;
      setFormed(false);
      setPhase("in");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // Run the sequence once the overlay is on screen.
  useEffect(() => {
    if (phase !== "in" || handle.current) return;
    document.body.style.overflow = "hidden";
    router.prefetch(TARGET);
    let cancelled = false;
    timers.current.push(window.setTimeout(go, FAILSAFE_MS));

    const probe = document.createElement("canvas");
    if (!(probe.getContext("webgl2") || probe.getContext("webgl"))) {
      timers.current.push(window.setTimeout(go, 400));
      return;
    }
    Promise.all([import("./engine"), import("@/lib/caduceus")])
      .then(async ([{ createIntro }, { caduceusPoints }]) => {
        const points = await caduceusPoints(window.innerWidth < 768 ? 18000 : 32000);
        if (cancelled || !canvas.current) return;
        handle.current = createIntro(canvas.current, {
          points,
          speed: SPEED,
          fit: 0.62,
          lift: 0.08,
          size: 0.72,
          onAssembled: () => {
            setFormed(true);
            timers.current.push(window.setTimeout(go, HOLD_MS));
          },
        });
      })
      .catch(go);

    return () => {
      cancelled = true;
    };
  }, [phase, go, router]);

  // Once the contact page has rendered underneath, release the particles.
  useEffect(() => {
    if (phase !== "in" || !navigated.current || pathname !== TARGET) return;
    clearTimers();
    window.scrollTo(0, 0);
    // Give the new page one frame to paint before the particles leave.
    const id = requestAnimationFrame(finish);
    return () => cancelAnimationFrame(id);
  }, [pathname, phase, finish]);

  useEffect(() => () => {
    clearTimers();
    handle.current?.dispose();
  }, []);

  if (phase === "idle") return null;

  return (
    <div className="ptrans" data-phase={phase} aria-live="polite">
      <div className="ptrans-bg" />
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden />
      <div className={`ptrans-copy absolute inset-x-0 top-[78%] flex flex-col items-center px-6 text-center ${formed ? "is-formed" : ""}`}>
        <p className="font-head text-[clamp(1.4rem,3vw,2.1rem)] font-semibold text-brand">Connecting you to care</p>
        <p className="mt-2 text-sm text-muted">Opening contact &amp; appointments</p>
      </div>
      <span className="sr-only">Opening the contact page</span>
    </div>
  );
}

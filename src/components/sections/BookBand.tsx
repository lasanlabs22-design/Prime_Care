"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { CalendarCheck, Check, Phone } from "lucide-react";
import { site } from "@/content/site";

const next = ["You tell us the problem", "We choose the right consultant", "We confirm your time"];

/**
 * Closing invitation, staged in depth: a room at the back, light crossing it, the
 * nurse standing in front of that light and rising out of the frame, and a glass
 * note nearest the viewer. The layers drift by different amounts as the pointer moves.
 */
export function BookBand() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--px", String(((e.clientX - r.left) / r.width - 0.5) * 2));
        el.style.setProperty("--py", String(((e.clientY - r.top) / r.height - 0.5) * 2));
      });
    };
    const rest = () => {
      cancelAnimationFrame(raf);
      el.style.setProperty("--px", "0");
      el.style.setProperty("--py", "0");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", rest);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", rest);
    };
  }, []);

  return (
    <section id="book-now" className="overflow-x-clip pt-24 pb-16 lg:pt-28 lg:pb-20">
      <div className="wrap">
        <div ref={stage} data-reveal className="band relative isolate text-white">
          {/* Frame: everything in here is clipped to the card */}
          <div className="absolute inset-0 -z-10 overflow-hidden rounded-[1.75rem] bg-[#34103a] shadow-[0_2px_4px_rgb(54_16_59/0.16),0_30px_60px_-24px_rgb(54_16_59/0.6)]">
            <div aria-hidden className="band-layer absolute -inset-4 [--d:-7px]">
              <Image src="/images/generated/band-room.webp" alt="" fill sizes="(min-width: 1024px) 700px, 100vw" className="!left-auto !w-full object-cover object-[40%_50%] lg:!w-[56%]" />
            </div>
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,#3d1446_0%,#3d1446_46%,rgb(61_20_70/0.55)_66%,rgb(61_20_70/0.1)_100%)] lg:bg-[linear-gradient(90deg,#34103a_0%,#451850_42%,rgb(74_26_84/0.86)_54%,rgb(96_40_108/0.32)_72%,rgb(96_40_108/0.06)_100%)]" />
            <span aria-hidden className="sweep" />
            <div aria-hidden className="absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14),inset_0_1px_0_rgb(255_255_255/0.35)]" />
          </div>

          <div className="relative grid lg:min-h-[26rem] lg:grid-cols-[minmax(0,1fr)_34rem]">
            <div className="relative z-10 px-6 pt-10 sm:px-12 sm:pt-12 lg:self-center lg:py-14 lg:pr-0 lg:pl-14">
              <h2 className="font-display text-[clamp(2.1rem,4vw,3.15rem)] leading-[1.08] font-normal tracking-[-0.01em] !text-white">Ready to meet your specialist?</h2>
              <p className="mt-4 max-w-[27rem] text-[1.02rem] leading-relaxed text-white/85">Tell us what is troubling you. Our front desk will confirm a time with the right consultant.</p>
              <div className="mt-7 grid gap-3 sm:flex">
                <Link href="/contact#book" className="btn btn-white !min-h-[3.25rem] !px-6">
                  <CalendarCheck className="h-[1.1rem] w-[1.1rem]" aria-hidden /> Book Appointment
                </Link>
                <a href={site.phoneHref} className="btn btn-ghost-white !min-h-[3.25rem] !px-6">
                  <Phone className="h-4 w-4 fill-current" aria-hidden /> {site.phone}
                </a>
              </div>
            </div>

            <div className="relative mt-6 h-[21rem] sm:mt-0 sm:h-[25rem] lg:h-auto">
              {/* Clipped at the sides and foot of the card, free to rise above its top edge */}
              <div className="absolute inset-0 rounded-br-[1.75rem] [clip-path:inset(-8rem_0_0_-8rem_round_0_0_1.75rem_0)]">
                <div className="band-layer absolute right-[-0.75rem] bottom-[-1.5rem] h-[112%] [--d:5px] lg:h-[122%]">
                  <Image
                    src="/images/generated/band-nurse.webp"
                    alt="A smiling care coordinator with a headset and tablet, ready to help"
                    width={1008}
                    height={1110}
                    sizes="(min-width: 1024px) 470px, 350px"
                    className="h-full w-auto max-w-none drop-shadow-[-18px_14px_26px_rgb(40_10_48/0.38)]"
                  />
                </div>
              </div>

              <div className="band-layer absolute top-12 left-0 hidden [--d:13px] sm:left-12 sm:block lg:-left-6">
                <div className="band-note w-[15.5rem] rounded-2xl border border-white/60 bg-white/85 p-5 text-ink backdrop-blur-md">
                  <p className="font-head text-[0.98rem] font-bold">What happens next</p>
                  <ol className="mt-3 space-y-2.5">
                    {next.map((n) => (
                      <li key={n} className="flex items-start gap-2.5 text-[0.86rem] leading-snug font-medium text-ink/85">
                        <span className="mt-px grid h-[1.15rem] w-[1.15rem] shrink-0 place-items-center rounded-full bg-accent-deep text-white">
                          <Check className="h-3 w-3" strokeWidth={3.2} aria-hidden />
                        </span>
                        {n}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { CalendarCheck, ChevronDown, Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { departments } from "@/content/departments";
import { doctorCutout, doctors } from "@/content/doctors";
import { site } from "@/content/site";
import { aboutLinks, DoctorsPanel, Go, IconLinks, patientLinks, Thumb, TreatmentsPanel } from "./NavPanels";

const menus = ["Doctors", "Treatments", "For Patients", "About Us"] as const;
type MenuName = (typeof menus)[number];
const menuId = (m: MenuName) => `menu-${m.toLowerCase().replace(/\s/g, "-")}`;

function currentMenu(path: string): MenuName | null {
  if (path.startsWith("/doctors")) return "Doctors";
  if (path.startsWith("/departments")) return "Treatments";
  if (path === "/contact") return "About Us";
  return null;
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState<MenuName | null>(null);
  const [sheet, setSheet] = useState(false);
  const pathname = usePathname();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const bar = useRef<HTMLElement>(null);
  const here = currentMenu(pathname);

  // Close everything when the route changes (adjusting state during render).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenu(null);
    setSheet(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = sheet ? "hidden" : "";
  }, [sheet]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenu(null);
      setSheet(false);
    };
    const onDown = (e: PointerEvent) => {
      if (!bar.current?.contains(e.target as Node)) setMenu(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
      clearTimeout(timer.current);
    };
  }, []);

  // A short delay on the way in and out, so crossing the bar does not flash menus.
  const onHover = (m: MenuName | null, wait: number) => (e: ReactPointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMenu(m), wait);
  };
  const close = () => {
    clearTimeout(timer.current);
    setMenu(null);
    setSheet(false);
  };

  const surface =
    sheet || menu
      ? "border-line bg-white"
      : scrolled
        ? "border-line bg-white/90 shadow-[0_10px_30px_-18px_rgb(54_16_59/0.35)] backdrop-blur-md"
        : "border-line/60 bg-white";

  return (
    <>
      <header
        ref={bar}
        onBlur={(e) => {
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenu(null);
        }}
        className={`sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${surface}`}
      >
        <div className="relative mx-auto flex h-[4.75rem] w-full max-w-[82rem] items-center justify-between gap-4 px-[var(--gutter)] lg:px-8">
          <Link href="/" aria-label={`${site.name} home`} onClick={close} className="rounded-lg">
            <Logo />
          </Link>

          <div className="flex items-center gap-2.5 sm:gap-3 xl:gap-5">
            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center">
                {menus.map((m) => {
                  const on = menu === m;
                  const lit = on || (!menu && here === m);
                  const wide = m === "Doctors" || m === "Treatments";
                  return (
                    <li key={m} className={wide ? "" : "relative"} onPointerEnter={onHover(m, menu ? 70 : 110)} onPointerLeave={onHover(null, 220)}>
                      <button
                        type="button"
                        aria-expanded={on}
                        aria-controls={menuId(m)}
                        onClick={() => {
                          clearTimeout(timer.current);
                          setMenu(on ? null : m);
                        }}
                        className={`relative flex h-[4.75rem] items-center gap-1.5 px-3 text-[0.9rem] font-semibold whitespace-nowrap transition-colors xl:px-4 ${lit ? "text-plum" : "text-ink/80 hover:text-plum"}`}
                      >
                        {m} <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${on ? "rotate-180" : ""}`} aria-hidden />
                        <span aria-hidden className={`absolute inset-x-3 bottom-0 h-[3px] rounded-t-full bg-plum transition-transform duration-300 xl:inset-x-4 ${lit ? "scale-x-100" : "scale-x-0"}`} />
                      </button>
                      <div
                        id={menuId(m)}
                        inert={!on}
                        className={`absolute top-full z-10 pt-2 transition-[opacity,translate,visibility] duration-200 ease-out ${wide ? "inset-x-[var(--gutter)] mx-auto max-w-[70rem] lg:inset-x-8" : "left-1/2 w-[16.5rem] -translate-x-1/2"} ${on ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0"}`}
                      >
                        <div className={`rounded-[1.4rem] border border-line bg-white shadow-[0_30px_60px_-20px_rgb(54_16_59/0.35)] ${wide ? "max-h-[calc(100dvh-6.5rem)] overflow-y-auto p-5" : "p-2.5"}`}>
                          {m === "Doctors" ? <DoctorsPanel onGo={close} /> : null}
                          {m === "Treatments" ? <TreatmentsPanel onGo={close} /> : null}
                          {m === "For Patients" ? <IconLinks items={patientLinks} onGo={close} /> : null}
                          {m === "About Us" ? <IconLinks items={aboutLinks} onGo={close} /> : null}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <span className="hidden items-center gap-2.5 border-l border-line pl-5 text-[0.82rem] font-semibold whitespace-nowrap text-ink/80 xl:flex">
              <span className="pulse-dot h-2 w-2 rounded-full bg-[#12a06a]" aria-hidden /> {site.hours}
            </span>
            <a href={site.phoneHref} className="btn btn-primary hidden sm:inline-flex">
              <Phone className="h-4 w-4 fill-current" aria-hidden /> {site.phone}
            </a>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-xl border border-line text-ink lg:hidden"
              aria-expanded={sheet}
              aria-controls="mobile-nav"
              aria-label={sheet ? "Close menu" : "Open menu"}
              onClick={() => setSheet((v) => !v)}
            >
              {sheet ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
            </button>
          </div>
        </div>

        {/* Phone and tablet: full-height sheet with the two main actions pinned to the bottom. */}
        <div
          id="mobile-nav"
          inert={!sheet}
          className={`absolute inset-x-0 top-full flex h-[calc(100dvh-4.75rem)] flex-col bg-white transition-[opacity,translate,visibility] duration-300 lg:hidden ${sheet ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0"}`}
        >
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-[var(--gutter)] pb-6">
            <Group label="Treatments" open>
              <ul className="grid gap-2 sm:grid-cols-2">
                {departments.map((d) => (
                  <li key={d.slug}>
                    <Link href={`/departments/${d.slug}`} onClick={close} className="group/row flex items-center gap-3 rounded-2xl border border-line p-2 pr-3">
                      <Thumb slug={d.slug} />
                      <span className="min-w-0 flex-1 text-[0.95rem] leading-tight font-semibold">{d.name}</span>
                      <Go />
                    </Link>
                  </li>
                ))}
              </ul>
            </Group>
            <Group label="Doctors">
              <ul className="grid gap-2 sm:grid-cols-2">
                {doctors.map((d) => (
                  <li key={d.slug}>
                    <Link href={`/doctors/${d.slug}`} onClick={close} className="group/row flex items-center gap-3 rounded-2xl border border-line p-2 pr-3">
                      <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-plum-100">
                        <Image src={doctorCutout(d.slug)} alt="" width={1000} height={1136} sizes="64px" className="absolute bottom-0 left-1/2 h-[96%] w-auto max-w-none -translate-x-1/2" />
                      </span>
                      <span className="min-w-0 flex-1 leading-tight">
                        <span className="block text-[0.95rem] font-semibold">{d.name}</span>
                        <span className="mt-1 block text-[0.8rem] text-plum">{d.speciality}</span>
                      </span>
                      <Go />
                    </Link>
                  </li>
                ))}
              </ul>
            </Group>
            <Group label="For Patients">
              <IconLinks items={patientLinks} onGo={close} />
            </Group>
            <Group label="About Us">
              <IconLinks items={aboutLinks} onGo={close} />
            </Group>
          </nav>
          <p className="flex items-center justify-center gap-2.5 pb-4 text-[0.9rem] font-semibold text-ink/80">
            <span className="h-2 w-2 rounded-full bg-[#12a06a]" aria-hidden /> {site.hours}
          </p>
          <div className="grid grid-cols-2 gap-3 border-t border-line bg-white px-[var(--gutter)] pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <a href={site.phoneHref} className="btn btn-outline !px-2">
              <Phone className="h-4 w-4" aria-hidden /> Call Now
            </a>
            <Link href="/contact#book" onClick={close} className="btn btn-primary !px-2">
              <CalendarCheck className="h-4 w-4" aria-hidden /> Book Visit
            </Link>
          </div>
        </div>
      </header>

      {/* Quietens the page behind an open menu. */}
      <div aria-hidden className={`pointer-events-none fixed inset-0 z-40 hidden bg-[rgb(30_10_40/0.2)] transition-opacity duration-300 lg:block ${menu ? "opacity-100" : "opacity-0"}`} />
    </>
  );
}

function Group({ label, open = false, children }: { label: string; open?: boolean; children: ReactNode }) {
  return (
    <details name="mobile-menu" open={open} className="group border-b border-line">
      <summary className="flex min-h-[3.75rem] cursor-pointer list-none items-center justify-between font-head text-[1.1rem] font-bold group-open:text-plum [&::-webkit-details-marker]:hidden">
        {label} <ChevronDown className="h-5 w-5 text-plum transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <div className="pb-5">{children}</div>
    </details>
  );
}

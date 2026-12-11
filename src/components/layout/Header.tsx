"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { site } from "@/content/site";

const nav = [
  { href: "/#doctors", label: "Our Doctors" },
  { href: "/#specialities", label: "Specialities" },
  { href: "/#surgeries", label: "Surgeries" },
  { href: "/#offers", label: "What We Offer" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu when the route changes (adjusting state during render).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
        // Doctor profiles open on a dark hero, so the bar stays solid there.
        scrolled || open || pathname.startsWith("/doctors") ? "bg-white/85 shadow-[0_1px_0_var(--line)] backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="wrap flex h-20 items-center justify-between gap-6">
        <Link href="/" aria-label={`${site.name} home`} className="rounded-lg">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-full px-4 py-2 text-[0.92rem] font-semibold text-ink/80 transition-colors hover:bg-sky hover:text-brand">
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={site.phoneHref} className="hidden items-center gap-2 px-3 text-sm font-bold text-ink xl:flex">
            <Phone className="h-4 w-4 text-brand" aria-hidden />
            {site.phone}
          </a>
          <Link href="/contact#book" className="btn btn-primary hidden !min-h-11 sm:inline-flex">
            Book Appointment
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full bg-sky text-brand-deep lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`grid overflow-hidden bg-white transition-[grid-template-rows] duration-500 ease-[var(--ease-out)] lg:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <nav aria-label="Mobile" className="min-h-0">
          <ul className="wrap flex flex-col gap-1 pb-8 pt-2">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setOpen(false)} className="block border-b border-line py-4 font-serif text-2xl text-ink">
                  {n.label}
                </Link>
              </li>
            ))}
            <li className="mt-5 flex flex-wrap gap-3">
              <Link href="/contact#book" onClick={() => setOpen(false)} className="btn btn-primary">
                Book Appointment
              </Link>
              <a href={site.phoneHref} className="btn btn-ghost">
                <Phone className="h-4 w-4" aria-hidden /> Call
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

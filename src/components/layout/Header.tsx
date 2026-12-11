"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Clock, Facebook, Instagram, MapPin, Menu, Phone, X, Youtube } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { departments } from "@/content/departments";
import { site } from "@/content/site";

const nav = [
  { href: "/#about", label: "About" },
  { href: "/#doctors", label: "Doctors" },
  { href: "/#specialities", label: "Specialities", menu: true },
  { href: "/#surgeries", label: "Surgeries" },
  { href: "/#packages", label: "Packages" },
  { href: "/contact", label: "Contact" },
];

function TopBar() {
  return (
    <div className="bg-brand-deep text-[0.8rem] text-white/85">
      <div className="wrap flex h-10 items-center justify-between gap-4">
        <div className="hidden items-center gap-6 md:flex">
          <span className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-[#7fd6d2]" aria-hidden /> SGS Arts College Road, Tirupati
          </span>
          <span className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-[#7fd6d2]" aria-hidden /> {site.hours}
          </span>
        </div>
        <div className="flex w-full items-center justify-between gap-5 md:w-auto">
          <a href={site.phoneHref} className="flex items-center gap-2 font-semibold text-white">
            <Phone className="h-3.5 w-3.5 text-[#7fd6d2]" aria-hidden />
            <span className="hidden sm:inline">Appointments &amp; Emergency:</span> {site.phone}
          </a>
          <span className="flex items-center gap-3">
            <a href={site.social.instagram} target="_blank" rel="noopener" aria-label="Prime Care on Instagram" className="text-white/80 hover:text-white">
              <Instagram className="h-4 w-4" />
            </a>
            <a href={site.social.youtube} target="_blank" rel="noopener" aria-label="Prime Care on YouTube" className="text-white/80 hover:text-white">
              <Youtube className="h-4 w-4" />
            </a>
            <a href={site.social.facebook} target="_blank" rel="noopener" aria-label="Prime Care on Facebook" className="text-white/80 hover:text-white">
              <Facebook className="h-4 w-4" />
            </a>
          </span>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the menu when the route changes (adjusting state during render).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <TopBar />
      <header className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? "shadow-[0_8px_30px_-12px_rgb(54_16_59/0.25)]" : "shadow-[0_1px_0_var(--line)]"}`}>
        <div className="wrap flex h-20 items-center justify-between gap-6">
          <Link href="/" aria-label={`${site.name} home`} className="rounded-lg">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden items-center xl:flex">
            {nav.map((n) =>
              n.menu ? (
                <div key={n.href} className="group relative">
                  <Link href={n.href} className="flex items-center gap-1 px-3 py-2 font-head text-[0.92rem] font-medium whitespace-nowrap text-ink/85 transition-colors hover:text-brand">
                    {n.label} <ChevronDown className="h-4 w-4 transition-transform group-focus-within:rotate-180 group-hover:rotate-180" aria-hidden />
                  </Link>
                  <div className="invisible absolute top-full left-0 w-72 translate-y-2 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <ul className="card overflow-hidden p-2">
                      {departments.map((d) => (
                        <li key={d.slug}>
                          <Link href={`/departments/${d.slug}`} className="block rounded-lg px-4 py-2.5 text-sm font-medium text-ink/85 hover:bg-lilac hover:text-brand">
                            {d.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <Link key={n.href} href={n.href} className="px-3 py-2 font-head text-[0.92rem] font-medium whitespace-nowrap text-ink/85 transition-colors hover:text-brand">
                  {n.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2">
            <a href={site.phoneHref} className="btn btn-outline hidden !min-h-11 2xl:inline-flex">
              <Phone className="h-4 w-4" aria-hidden /> Call Now
            </a>
            <Link href="/contact#book" className="btn btn-primary hidden !min-h-11 sm:inline-flex">
              Book Appointment
            </Link>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-xl bg-lilac text-brand xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div id="mobile-nav" className={`grid overflow-hidden bg-white transition-[grid-template-rows] duration-500 xl:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
          <nav aria-label="Mobile" className="min-h-0">
            <ul className="wrap flex max-h-[calc(100dvh-8rem)] flex-col overflow-y-auto pb-8">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} onClick={() => setOpen(false)} className="block border-b border-line py-3.5 font-head text-lg font-medium text-ink">
                    {n.label}
                  </Link>
                </li>
              ))}
              {departments.map((d) => (
                <li key={d.slug}>
                  <Link href={`/departments/${d.slug}`} onClick={() => setOpen(false)} className="block border-b border-line py-3 pl-4 text-sm text-muted">
                    {d.name}
                  </Link>
                </li>
              ))}
              <li className="mt-5 flex flex-wrap gap-3">
                <Link href="/contact#book" onClick={() => setOpen(false)} className="btn btn-primary">
                  Book Appointment
                </Link>
                <a href={site.phoneHref} className="btn btn-outline">
                  <Phone className="h-4 w-4" aria-hidden /> Call Now
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}

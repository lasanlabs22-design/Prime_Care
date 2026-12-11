import Link from "next/link";
import { CalendarCheck, Clock, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ParticleLogo } from "@/components/particles/ParticleLogo";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { departments } from "@/content/departments";
import { doctors } from "@/content/doctors";
import { mapsLink, site } from "@/content/site";

const quick = [
  { href: "/#about", label: "About Us" },
  { href: "/#doctors", label: "Our Doctors" },
  { href: "/#surgeries", label: "Treatments & Surgeries" },
  { href: "/#packages", label: "Care Packages" },
  { href: "/contact", label: "Contact Us" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-deep pb-28 text-white sm:pb-0">
      <div className="absolute top-0 right-[-6%] hidden h-full w-[38%] opacity-60 lg:block">
        <ParticleLogo tint="rgba(255,255,255,0.16)" count={1600} fit={0.78} size={1.6} cx={0.55} />
      </div>

      {/* Appointment strip */}
      <div className="relative border-b border-white/10">
        <div className="wrap flex flex-col items-start justify-between gap-6 py-10 md:flex-row md:items-center">
          <div>
            <p className="font-head text-2xl font-semibold text-white">Need to see a specialist?</p>
            <p className="mt-1 text-white/70">Call us or book online. Our front desk will confirm your time.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={site.phoneHref} className="btn btn-ghost-white">
              <Phone className="h-4 w-4" aria-hidden /> {site.phone}
            </a>
            <a href={site.phone2Href} className="btn btn-ghost-white">
              <Phone className="h-4 w-4" aria-hidden /> {site.phone2}
            </a>
            <Link href="/contact#book" className="btn bg-accent text-white hover:bg-accent-deep">
              <CalendarCheck className="h-4 w-4" aria-hidden /> Book Appointment
            </Link>
          </div>
        </div>
      </div>

      <div className="wrap relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo light />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/65">{site.description}</p>
          <p className="mt-6 text-xs font-semibold tracking-[0.16em] text-white/50 uppercase">Follow us</p>
          <div className="mt-3">
            <SocialLinks />
          </div>
        </div>

        <div>
          <h2 className="font-head text-base font-semibold text-white">Quick Links</h2>
          <span className="mt-3 block h-0.5 w-10 rounded bg-accent" />
          <ul className="mt-5 space-y-2.5 text-sm">
            {quick.map((q) => (
              <li key={q.href}>
                <Link href={q.href} className="text-white/75 hover:text-white">
                  {q.label}
                </Link>
              </li>
            ))}
            {doctors.map((d) => (
              <li key={d.slug}>
                <Link href={`/doctors/${d.slug}`} className="text-white/75 hover:text-white">
                  {d.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-head text-base font-semibold text-white">Specialities</h2>
          <span className="mt-3 block h-0.5 w-10 rounded bg-accent" />
          <ul className="mt-5 space-y-2.5 text-sm">
            {departments.map((d) => (
              <li key={d.slug}>
                <Link href={`/departments/${d.slug}`} className="text-white/75 hover:text-white">
                  {d.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-head text-base font-semibold text-white">Contact Us</h2>
          <span className="mt-3 block h-0.5 w-10 rounded bg-accent" />
          <ul className="mt-5 space-y-4 text-sm text-white/80">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7fd6d2]" aria-hidden />
              <a href={mapsLink} target="_blank" rel="noopener" className="hover:text-white">
                {site.address.line1}, {site.address.line2}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#7fd6d2]" aria-hidden />
              <span className="flex flex-col gap-1">
                <a href={site.phoneHref} className="hover:text-white">
                  {site.phone}
                </a>
                <a href={site.phone2Href} className="hover:text-white">
                  {site.phone2}
                </a>
              </span>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#7fd6d2]" aria-hidden />
              {site.hours}
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        {/* Copyright left, Lasan Labs credit centred, emergency note right. */}
        <div className="wrap grid items-center justify-items-center gap-3 py-6 text-center text-xs text-white/50 md:grid-cols-[1fr_auto_1fr] md:text-left">
          <p className="md:justify-self-start">
            © {new Date().getFullYear()} {site.name}, {site.city}. All rights reserved.
          </p>
          <p className="powered-by text-[0.8rem] text-white/60">
            <span>Powered by</span>
            <span className="lasan-signature">Lasan Labs</span>
          </p>
          <p className="md:justify-self-end md:text-right">In a medical emergency, call the hospital immediately or dial 108.</p>
        </div>
      </div>
    </footer>
  );
}

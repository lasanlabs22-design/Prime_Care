import Link from "next/link";
import { Clock, Instagram, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { departments } from "@/content/departments";
import { doctors } from "@/content/doctors";
import { mapsLink, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-night pb-28 text-white sm:pb-10">
      <div className="dot-field absolute inset-0 opacity-50" aria-hidden />
      <div className="wrap relative pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-xs font-serif text-2xl leading-snug text-white/90 italic">{site.tagline}.</p>
            <p className="mt-4 max-w-sm text-sm text-white/55">{site.description}</p>
          </div>

          <div>
            <h2 className="font-sans text-xs font-bold tracking-[0.2em] text-white/50 uppercase">Specialities</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {departments.map((d) => (
                <li key={d.slug}>
                  <Link href={`/departments/${d.slug}`} className="text-white/80 transition-colors hover:text-white">
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-xs font-bold tracking-[0.2em] text-white/50 uppercase">Doctors</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {doctors.map((d) => (
                <li key={d.slug}>
                  <Link href={`/doctors/${d.slug}`} className="text-white/80 transition-colors hover:text-white">
                    {d.name}
                    <span className="block text-xs text-white/45">{d.qualifications.join(", ")}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-xs font-bold tracking-[0.2em] text-white/50 uppercase">Visit</h2>
            <ul className="mt-5 space-y-4 text-sm text-white/80">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden />
                <a href={mapsLink} target="_blank" rel="noopener" className="hover:text-white">
                  {site.address.line1}, {site.address.line2}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden />
                <a href={site.phoneHref} className="hover:text-white">
                  {site.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden />
                {site.hours}
              </li>
              <li className="flex gap-3">
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden />
                <a href={site.social.instagram} target="_blank" rel="noopener" className="hover:text-white">
                  @primecare_hospital_tirupati
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}, {site.city}. All rights reserved.
          </p>
          <p>In an emergency, call the hospital immediately or dial 108.</p>
        </div>
      </div>
    </footer>
  );
}

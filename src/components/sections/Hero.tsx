import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, Star } from "lucide-react";
import { Mark } from "@/components/brand/Mark";
import { deptIcon } from "@/components/ui/icons";
import { departments } from "@/content/departments";
import { doctors } from "@/content/doctors";
import { mapsLink, site } from "@/content/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24">
      {/* Light wash */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_85%_10%,#dceafe_0%,transparent_70%),radial-gradient(50%_50%_at_0%_100%,#e3f6f2_0%,transparent_70%)]" />

      <div className="wrap grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <p data-hero className="chip">
            <span className="pulse-dot h-2 w-2 rounded-full bg-mint" aria-hidden />
            {site.hours} · SGS Arts College Road, Tirupati
          </p>

          <h1 data-hero style={{ "--d": "120ms" } as React.CSSProperties} className="mt-7 text-display text-ink">
            Committed to care, <em className="text-brand">from first consult</em> to full recovery.
          </h1>

          <p data-hero style={{ "--d": "240ms" } as React.CSSProperties} className="mt-7 max-w-xl text-lead text-muted">
            A multi speciality hospital for women&apos;s health and surgery in Tirupati, where you are seen, treated and followed up by
            the same specialist consultants.
          </p>

          <div data-hero style={{ "--d": "360ms" } as React.CSSProperties} className="mt-9 flex flex-wrap gap-3">
            <Link href="/contact#book" className="btn btn-primary">
              Book an Appointment <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <a href={site.phoneHref} className="btn btn-ghost">
              <Phone className="h-4 w-4" aria-hidden /> {site.phone}
            </a>
          </div>

          <a
            href={mapsLink}
            target="_blank"
            rel="noopener"
            data-hero
            style={{ "--d": "420ms" } as React.CSSProperties}
            className="mt-8 inline-flex items-center gap-3 text-sm text-muted hover:text-ink"
          >
            <span className="flex text-amber-400" aria-hidden>
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </span>
            <span>
              <strong className="text-ink">{site.rating.value}</strong> on Google · {site.rating.count} patient reviews
            </span>
          </a>

          <ul data-hero style={{ "--d": "480ms" } as React.CSSProperties} className="mt-8 grid gap-3 sm:grid-cols-2">
            {doctors.map((d) => (
              <li key={d.slug}>
                <Link
                  href={`/doctors/${d.slug}`}
                  className="group flex items-center gap-4 rounded-2xl bg-white/80 p-3 pr-5 shadow-[0_0_0_1px_var(--line)] backdrop-blur transition-shadow hover:shadow-[0_0_0_1px_var(--brand)]"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand to-brand-deep font-serif text-lg text-white">
                    {d.initials}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-bold text-ink">{d.name}</span>
                    <span className="block truncate text-xs text-muted">{d.qualifications.join(", ")}</span>
                  </span>
                  <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-brand transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div data-hero style={{ "--d": "200ms" } as React.CSSProperties} className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-[0_60px_120px_-50px_rgb(6_48_110/0.55)] sm:aspect-[5/5] lg:aspect-[4/5]">
            <Image
              src="/images/hero-theatre.jpg"
              alt="A bright, spotless operation theatre with surgical lights"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 92vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06306e]/70 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <p className="text-xs font-bold tracking-[0.2em] text-white/70 uppercase">Specialities</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {departments.map((d) => {
                  const Icon = deptIcon[d.icon];
                  return (
                    <li key={d.slug}>
                      <Link
                        href={`/departments/${d.slug}`}
                        className="flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-2 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white hover:text-brand-deep"
                      >
                        <Icon className="h-4 w-4" aria-hidden /> {d.short}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="absolute -top-5 -left-4 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-[0_20px_50px_-20px_rgb(11_27_51/0.35)] sm:-left-8">
            <Mark className="h-11 w-11" />
            <div className="leading-tight">
              <p className="text-sm font-bold text-ink">Consultant-led care</p>
              <p className="text-xs text-muted">OBG · Surgery · Ortho · Urology</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowRight, BadgeCheck, CalendarCheck, Clock, MapPin, Phone, Star, Stethoscope } from "lucide-react";
import { ParticleLogo } from "@/components/particles/ParticleLogo";
import { delay } from "@/components/ui/icons";
import { doctors } from "@/content/doctors";
import { mapsLink, site } from "@/content/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#fbf6fb_0%,#ffffff_70%)]">
      <div aria-hidden className="absolute -top-32 -right-32 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(0_158_154/0.12),transparent)]" />
      <div aria-hidden className="absolute -bottom-40 -left-40 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(80_28_84/0.08),transparent)]" />

      <div className="wrap relative grid items-center gap-10 pt-12 pb-32 lg:grid-cols-[1.1fr_1fr] lg:pt-16 lg:pb-40">
        <div>
          <p data-hero className="pill">
            <span className="pulse-dot h-2 w-2 rounded-full bg-accent" aria-hidden /> Multi Speciality Hospital in Tirupati
          </p>
          <h1 data-hero style={delay(100)} className="mt-5 text-display">
            Trusted care for <span className="text-brand">women</span>, <span className="text-accent">mothers</span> &amp; families
          </h1>
          <p data-hero style={delay(200)} className="mt-5 max-w-xl text-lead text-muted">
            Obstetrics &amp; gynaecology, general and laparoscopic surgery, varicose veins, orthopaedics and urology, led by
            specialist consultants on SGS Arts College Road, Tirupati.
          </p>

          <ul data-hero style={delay(300)} className="mt-7 grid max-w-xl gap-3 sm:grid-cols-2">
            {doctors.map((d) => (
              <li key={d.slug}>
                <Link href={`/doctors/${d.slug}`} className="card card-hover flex items-center gap-3 p-3">
                  <span className="icon-badge !h-11 !w-11 shrink-0 !rounded-xl">
                    <Stethoscope className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="min-w-0 leading-tight">
                    <span className="block truncate font-head text-sm font-semibold text-ink">{d.name}</span>
                    <span className="block truncate text-xs text-muted">{d.qualifications.join(", ")}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div data-hero style={delay(400)} className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact#book" className="btn btn-primary">
              <CalendarCheck className="h-4 w-4" aria-hidden /> Book Appointment
            </Link>
            <a href={site.phoneHref} className="btn btn-accent">
              <Phone className="h-4 w-4" aria-hidden /> Call {site.phone}
            </a>
          </div>

          <div data-hero style={delay(500)} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
            <a href={mapsLink} target="_blank" rel="noopener" className="flex items-center gap-2 hover:text-ink">
              <span className="flex text-amber-400" aria-hidden>
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </span>
              <strong className="text-ink">{site.rating.value}/5</strong> Google rating ({site.rating.count} reviews)
            </a>
            <span className="flex items-center gap-2">
              <BadgeCheck className="h-4 w-4 text-accent" aria-hidden /> Specialist-led care
            </span>
          </div>
        </div>

        {/* Particle logo stage */}
        <div data-hero style={delay(150)} className="relative">
          <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
            <div aria-hidden className="absolute inset-[6%] rounded-full bg-white shadow-[0_40px_100px_-40px_rgb(80_28_84/0.35)] ring-1 ring-line" />
            <div aria-hidden className="absolute inset-[14%] rounded-full border border-dashed border-accent/30" />
            <div className="absolute inset-0">
              <ParticleLogo count={5200} fit={0.6} size={2.1} />
            </div>

            <div className="card absolute top-[8%] -left-2 flex items-center gap-3 p-3 pr-4 sm:left-0">
              <span className="icon-badge !h-10 !w-10 !rounded-xl">
                <Clock className="h-5 w-5" aria-hidden />
              </span>
              <span className="leading-tight">
                <span className="block font-head text-sm font-semibold">{site.hours}</span>
                <span className="block text-xs text-muted">Deliveries &amp; emergencies</span>
              </span>
            </div>
            <div className="card absolute right-0 bottom-[10%] flex items-center gap-3 p-3 pr-4">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-rosesoft text-rose">
                <Star className="h-5 w-5 fill-current" aria-hidden />
              </span>
              <span className="leading-tight">
                <span className="block font-head text-sm font-semibold">{site.rating.value} on Google</span>
                <span className="block text-xs text-muted">{site.rating.count} patient reviews</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const actions = [
  { icon: CalendarCheck, title: "Book Appointment", body: "Request a slot with our specialists online.", href: "/contact#book", cta: "Book now" },
  { icon: Phone, title: "Call the Hospital", body: `${site.hours}. Speak to our front desk.`, href: site.phoneHref, cta: site.phone },
  { icon: Stethoscope, title: "Find a Doctor", body: "Meet our gynaecologist and general surgeon.", href: "/#doctors", cta: "View doctors" },
  { icon: MapPin, title: "Visit Us", body: "SGS Arts College Road, STV Nagar, Tirupati.", href: mapsLink, cta: "Get directions", external: true },
];

/** Quick-action cards overlapping the bottom of the hero. */
export function QuickActions() {
  return (
    <section className="relative z-10 -mt-20 lg:-mt-24">
      <div className="wrap grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {actions.map((a, i) => (
          <a
            key={a.title}
            href={a.href}
            {...(a.external ? { target: "_blank", rel: "noopener" } : {})}
            data-reveal
            style={delay(i * 80)}
            className={`card card-hover group flex flex-col p-6 ${i === 0 ? "!border-brand bg-brand text-white" : ""}`}
          >
            <span className={`grid h-12 w-12 place-items-center rounded-xl ${i === 0 ? "bg-white/15 text-white" : "bg-mintsoft text-accent"}`}>
              <a.icon className="h-6 w-6" aria-hidden />
            </span>
            <h2 className={`mt-4 text-h3 ${i === 0 ? "!text-white" : ""}`}>{a.title}</h2>
            <p className={`mt-1 text-sm ${i === 0 ? "text-white/75" : "text-muted"}`}>{a.body}</p>
            <span className={`mt-4 inline-flex items-center gap-2 font-head text-sm font-semibold ${i === 0 ? "text-white" : "text-brand"}`}>
              {a.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

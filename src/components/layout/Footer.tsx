import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarCheck } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Gem } from "@/components/ui/Gem";
import { SocialLinks, WhatsAppIcon } from "@/components/ui/SocialLinks";
import { MapPinIcon, PhoneCallIcon, SirenIcon } from "@/components/ui/phosphor";
import { departments } from "@/content/departments";
import { doctorCutout, doctors } from "@/content/doctors";
import { mapsLink, site, whatsappLink } from "@/content/site";

const columns = [
  { title: "Departments", links: departments.map((d) => ({ href: `/departments/${d.slug}`, label: d.name })) },
  {
    title: "For Patients",
    links: [
      { href: "/contact#book", label: "Book an Appointment" },
      { href: "/#second-opinion", label: "Second Opinion" },
      { href: "/#insurance", label: "Insurance Help" },
      { href: "/#care", label: "Your Stay With Us" },
      { href: "/#faq", label: "Common Questions" },
    ],
  },
  {
    title: "Prime Care",
    links: [
      { href: "/#promises", label: "Our Promises" },
      { href: "/#work", label: "Signature Treatments" },
      { href: "/#family", label: "Who We Care For" },
      { href: "/contact", label: "Contact & Location" },
    ],
  },
];

const heading = "font-head text-[0.98rem] font-bold !text-white";
const panel = "flex gap-4 p-5 lg:p-7";
const panelLabel = "block text-[0.85rem] text-white/75";

export function Footer() {
  return (
    <footer className="on-dark relative isolate overflow-hidden bg-[#34103a] pb-24 text-white sm:pb-0">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_32rem_at_10%_-8%,#7d3786_0%,transparent_70%),radial-gradient(48rem_34rem_at_104%_42%,rgb(0_126_122/0.4)_0%,transparent_70%),linear-gradient(180deg,#4d1c55_0%,#2a0b30_100%)]"
      />
      <div aria-hidden className="h-1 bg-[linear-gradient(90deg,var(--rose),var(--plum-400)_45%,var(--accent))]" />

      <div className="wrap pt-12 lg:pt-16">
        {/* Who we are, and the two things people come to a footer to do */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Link href="/" aria-label={`${site.name} home`} className="inline-flex rounded-xl">
              <Logo light />
            </Link>
            <p className="mt-7 max-w-xl font-display text-[clamp(1.85rem,3.6vw,2.85rem)] leading-[1.12] text-balance">Here when your family needs us.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:flex [&>.btn]:max-sm:px-2">
            <Link href="/contact#book" className="btn btn-white">
              <CalendarCheck className="h-4 w-4" aria-hidden /> Book Appointment
            </Link>
            <a href={whatsappLink("Hello Prime Care, I would like some help.")} target="_blank" rel="noopener" className="btn btn-ghost-white">
              <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" /> WhatsApp Us
            </a>
          </div>
        </div>

        <ul className="mt-10 grid divide-y divide-white/15 rounded-[1.5rem] border border-white/15 bg-white/[0.06] lg:grid-cols-[1fr_1.45fr_1.15fr] lg:divide-x lg:divide-y-0">
          <li className={panel}>
            <Gem icon={PhoneCallIcon} tone="plum" size="sm" />
            <div>
              <span className={panelLabel}>Call us</span>
              <a href={site.phoneHref} className="mt-1 block font-head text-[1.08rem] font-bold whitespace-nowrap hover:underline">
                {site.phone}
              </a>
              <a href={site.phone2Href} className="mt-1 block font-head text-[1.08rem] font-bold whitespace-nowrap hover:underline">
                {site.phone2}
              </a>
            </div>
          </li>
          <li className={panel}>
            <Gem icon={MapPinIcon} tone="teal" size="sm" />
            <div>
              <span className={panelLabel}>Visit us</span>
              <p className="mt-1 text-[0.97rem] leading-relaxed font-medium">
                {site.address.line1}, {site.address.line2}
              </p>
              <a href={mapsLink} target="_blank" rel="noopener" className="mt-1.5 inline-flex items-center gap-1 text-[0.9rem] font-bold text-[#f1c4d6] hover:text-white">
                Get directions <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </li>
          <li className={panel}>
            <Gem icon={SirenIcon} tone="rose" size="sm" />
            <div>
              <span className={panelLabel}>Emergency</span>
              <p className="mt-1 font-head text-[1.08rem] font-bold">Call us at once</p>
              <p className="mt-1 text-[0.9rem] leading-snug text-white/80">Or dial 108 for an ambulance.</p>
            </div>
          </li>
        </ul>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.2fr_1fr_1fr_1.2fr]">
          {columns.map((c, i) => (
            <nav key={c.title} aria-label={c.title} className={i === 0 ? "max-sm:col-span-2" : ""}>
              <h2 className={heading}>{c.title}</h2>
              <ul className="mt-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="inline-flex min-h-9 items-center text-[0.92rem] text-white/80 underline decoration-transparent underline-offset-4 transition-colors hover:text-white hover:decoration-white/60">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <nav aria-label="Our Doctors" className="max-sm:col-span-2">
            <h2 className={heading}>Our Doctors</h2>
            <ul className="mt-4 space-y-3.5">
              {doctors.map((d) => (
                <li key={d.slug}>
                  <Link href={`/doctors/${d.slug}`} className="group flex items-center gap-3">
                    <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-[linear-gradient(160deg,#f8e9f3,#dcc3e3)] ring-2 ring-white/20 transition-shadow group-hover:ring-white/60">
                      <Image src={doctorCutout(d.slug)} alt="" width={1000} height={1136} sizes="80px" className="absolute top-[5%] left-1/2 h-[125%] w-auto max-w-none -translate-x-1/2" />
                    </span>
                    <span className="leading-tight">
                      <span className="block text-[0.94rem] font-semibold">{d.name}</span>
                      <span className="mt-1 block text-[0.8rem] text-white/75">{d.speciality}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-white/15 py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.95rem] text-white/85">Follow Prime Care for health tips and hospital updates.</p>
          <SocialLinks />
        </div>
      </div>

      {/* Copyright left, Lasan Labs credit centred, city right */}
      <div className="border-t border-white/10 bg-black/20">
        <div className="wrap grid items-center justify-items-center gap-2.5 py-5 text-center text-[0.8rem] text-white/75 md:grid-cols-[1fr_auto_1fr]">
          <p className="md:justify-self-start">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="powered-by text-[0.8rem] text-white/85">
            <span>Powered by</span>
            <span className="lasan-signature">Lasan Labs</span>
          </p>
          <p className="md:justify-self-end">{site.address.line2}</p>
        </div>
      </div>
    </footer>
  );
}

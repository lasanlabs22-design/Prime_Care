import { MapPin, Navigation, Phone } from "lucide-react";
import { SectionHead } from "@/components/ui/SectionHead";
import { mapsEmbed, mapsLink, site } from "@/content/site";

export function Visit() {
  return (
    <section id="visit" className="section">
      <div className="wrap">
        <SectionHead eyebrow="Our Location" title="Prime Care in" accent="Tirupati" />
        <div className="mx-auto mt-9 grid max-w-[64rem] gap-4 md:grid-cols-[1fr_1.35fr]">
          <div data-reveal className="relative isolate flex flex-col overflow-hidden rounded-[1.25rem] bg-[linear-gradient(170deg,#a95bb1_0%,#7a3582_34%,#5d2363_100%)] p-6 text-white shadow-[0_10px_24px_-10px_rgb(107_42_113/0.6)]">
            <span aria-hidden className="absolute -right-16 -bottom-20 -z-10 h-64 w-64 rounded-full border-[26px] border-white/[0.06]" />
            <span className="grid h-14 w-14 place-items-center rounded-2xl border border-white/70 bg-white/10">
              <MapPin className="h-6 w-6" aria-hidden />
            </span>
            <h3 className="mt-6 text-xl font-bold !text-white">{site.name}</h3>
            <span className="mt-2.5 block h-0.5 w-16 bg-white" />
            <p className="mt-4 text-[0.95rem] leading-relaxed text-white/90">
              {site.address.line1}, {site.address.line2}
            </p>
            <ul className="mt-5 space-y-2.5 text-[0.95rem]">
              <li className="flex gap-3">
                <Phone className="mt-1 h-4 w-4 shrink-0" aria-hidden />
                <span className="flex flex-col gap-1">
                  <a href={site.phoneHref} className="font-semibold hover:underline">
                    {site.phone}
                  </a>
                  <a href={site.phone2Href} className="font-semibold hover:underline">
                    {site.phone2}
                  </a>
                </span>
              </li>
            </ul>
            <div className="mt-auto pt-7">
              <a href={mapsLink} target="_blank" rel="noopener" className="btn btn-white w-full">
                <Navigation className="h-4 w-4" aria-hidden /> Get Directions
              </a>
            </div>
          </div>
          <div data-reveal className="card relative min-h-[20rem] overflow-hidden md:min-h-[27rem]">
            <iframe title={`Map showing ${site.name}`} src={mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0" />
          </div>
        </div>
      </div>
    </section>
  );
}

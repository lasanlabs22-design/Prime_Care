import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { mapsEmbed, mapsLink, site } from "@/content/site";

export function Visit() {
  return (
    <section id="visit" className="pb-24 lg:pb-32">
      <div className="wrap grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div data-reveal className="card flex flex-col justify-between p-8 lg:p-12">
          <div>
            <p className="eyebrow">Visit us</p>
            <h2 className="mt-5 text-h2">Find Prime Care in Tirupati.</h2>
            <ul className="mt-10 space-y-6">
              <li className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden />
                <span>
                  <span className="block font-bold">{site.name}</span>
                  <span className="text-muted">
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                  </span>
                </span>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden />
                <a href={site.phoneHref} className="font-bold hover:text-brand">
                  {site.phone}
                </a>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden />
                <span className="font-bold">{site.hours}</span>
              </li>
            </ul>
          </div>
          <a href={mapsLink} target="_blank" rel="noopener" className="btn btn-primary mt-10 w-fit">
            <Navigation className="h-4 w-4" aria-hidden /> Get directions
          </a>
        </div>
        <div data-reveal style={{ "--d": "120ms" } as React.CSSProperties} className="relative min-h-[24rem] overflow-hidden rounded-[1.75rem] bg-paper ring-1 ring-line">
          <iframe
            title={`Map showing ${site.name}`}
            src={mapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0 grayscale-[0.2]"
          />
        </div>
      </div>
    </section>
  );
}

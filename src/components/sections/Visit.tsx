import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { SectionHead } from "@/components/ui/SectionHead";
import { delay } from "@/components/ui/icons";
import { mapsEmbed, mapsLink, site } from "@/content/site";

export function Visit() {
  const cards = [
    { icon: MapPin, title: "Address", body: `${site.address.line1}, ${site.address.line2}`, href: mapsLink, cta: "Get directions", external: true },
    { icon: Clock, title: "Timings", body: site.hours, href: "/contact#book", cta: "Book appointment" },
  ];
  return (
    <section id="visit" className="section">
      <div className="wrap">
        <SectionHead eyebrow="Visit Us" title="Find Prime Care Hospital" />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {/* Two hospital lines, each its own tap-to-call link. */}
          <div data-reveal style={delay(80)} className="card card-hover flex items-start gap-4 p-6 order-2">
            <span className="icon-badge shrink-0">
              <Phone className="h-6 w-6" aria-hidden />
            </span>
            <span>
              <span className="block font-head font-semibold text-ink">Phone</span>
              {[
                [site.phone, site.phoneHref],
                [site.phone2, site.phone2Href],
              ].map(([n, href]) => (
                <a key={n} href={href} className="mt-1 flex items-center gap-2 text-sm text-muted hover:text-brand">
                  {n} <span className="font-head text-xs font-semibold text-brand">Call</span>
                </a>
              ))}
            </span>
          </div>
          {cards.map((c, i) => (
            <a
              key={c.title}
              href={c.href}
              {...(c.external ? { target: "_blank", rel: "noopener" } : {})}
              data-reveal
              style={delay(i * 160)}
              className={`card card-hover flex items-start gap-4 p-6 ${i === 0 ? "order-1" : "order-3"}`}
            >
              <span className="icon-badge shrink-0">
                <c.icon className="h-6 w-6" aria-hidden />
              </span>
              <span>
                <span className="block font-head font-semibold text-ink">{c.title}</span>
                <span className="mt-1 block text-sm text-muted">{c.body}</span>
                <span className="mt-2 inline-flex items-center gap-1.5 font-head text-sm font-semibold text-brand">
                  {c.title === "Address" ? <Navigation className="h-3.5 w-3.5" aria-hidden /> : null}
                  {c.cta}
                </span>
              </span>
            </a>
          ))}
        </div>
        <div data-reveal className="card relative mt-6 h-[24rem] overflow-hidden p-0">
          <iframe title={`Map showing ${site.name}`} src={mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0" />
        </div>
      </div>
    </section>
  );
}

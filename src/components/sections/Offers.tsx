import Image from "next/image";
import { Activity, ArrowRight, BedDouble, CircleCheck, FileCheck2, Siren } from "lucide-react";
import { SectionHead } from "@/components/ui/SectionHead";
import { delay } from "@/components/ui/icons";
import { programs } from "@/content/offers";
import { whatsappLink } from "@/content/site";

const icons = [BedDouble, Activity, FileCheck2, Siren];

export function Offers() {
  const featured = programs.filter((p) => p.image);
  const compact = programs.filter((p) => !p.image);
  return (
    <section id="packages" className="section">
      <div className="wrap">
        <SectionHead
          eyebrow="What We Offer"
          title="Care packages & services"
          lead="Structured care for the moments that matter most. Ask our front desk for current package details and inclusions."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {featured.map((p, i) => (
            <article key={p.title} data-reveal style={delay(i * 100)} className="card card-hover img-zoom grid overflow-hidden sm:grid-cols-[0.9fr_1.1fr]">
              <div className="relative min-h-56 overflow-hidden">
                <Image src={p.image!} alt={p.imageAlt ?? ""} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 40vw, 92vw" className="object-cover" />
                <span className="absolute top-4 left-4 rounded-lg bg-rose px-3 py-1 text-xs font-semibold text-white shadow">{p.tag}</span>
              </div>
              <div className="flex flex-col p-6">
                <h3 className="text-h3">{p.title}</h3>
                <p className="mt-2 text-sm text-muted">{p.body}</p>
                <ul className="mt-4 space-y-2">
                  {p.includes.map((x) => (
                    <li key={x} className="flex gap-2 text-sm text-ink/85">
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden /> {x}
                    </li>
                  ))}
                </ul>
                <a href={whatsappLink(`Hello Prime Care, please share details of the ${p.title} package.`)} target="_blank" rel="noopener" className="btn btn-primary mt-6 w-fit">
                  Enquire Now <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {compact.map((p, i) => {
            const Icon = icons[i % icons.length];
            return (
              <article key={p.title} data-reveal style={delay(i * 80)} className="card card-hover flex flex-col border-t-4 !border-t-accent p-6">
                <span className="icon-badge">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <p className="mt-5 text-xs font-semibold tracking-wide text-rose uppercase">{p.tag}</p>
                <h3 className="mt-1 font-head text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted">{p.body}</p>
                <ul className="mt-4 space-y-1.5 border-t border-line pt-4">
                  {p.includes.map((x) => (
                    <li key={x} className="flex gap-2 text-sm text-ink/80">
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden /> {x}
                    </li>
                  ))}
                </ul>
                <a href={whatsappLink(`Hello Prime Care, I would like to know about ${p.title}.`)} target="_blank" rel="noopener" className="mt-auto inline-flex items-center gap-2 pt-5 font-head text-sm font-semibold text-brand">
                  Enquire now <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

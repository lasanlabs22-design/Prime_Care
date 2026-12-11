import Image from "next/image";
import { ArrowRight, BedDouble, FileCheck2, Siren, Activity, CircleCheck } from "lucide-react";
import { SectionHead } from "@/components/ui/SectionHead";
import { programs } from "@/content/offers";
import { whatsappLink } from "@/content/site";

const compactIcons = [BedDouble, Activity, FileCheck2, Siren];

export function Offers() {
  const featured = programs.filter((p) => p.image);
  const compact = programs.filter((p) => !p.image);
  return (
    <section id="offers" className="py-24 lg:py-36">
      <div className="wrap">
        <SectionHead
          eyebrow="What Prime Care offers"
          title={
            <>
              Care programmes built around <em className="text-brand">real life.</em>
            </>
          }
          lead="Structured care for the moments that matter most, with every detail explained up front. Ask us for current package details and inclusions."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {featured.map((p, i) => (
            <article key={p.title} data-reveal style={{ "--d": `${i * 100}ms` } as React.CSSProperties} className="card img-zoom group overflow-hidden">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image src={p.image!} alt={p.imageAlt ?? ""} fill sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover" />
                <span className="absolute top-5 left-5 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-bold text-brand-deep backdrop-blur">{p.tag}</span>
              </div>
              <div className="p-8 lg:p-10">
                <h3 className="text-h3">{p.title}</h3>
                <p className="mt-3 text-muted">{p.body}</p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {p.includes.map((x) => (
                    <li key={x} className="flex gap-2.5 text-sm font-semibold text-ink/85">
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-mint" aria-hidden /> {x}
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappLink(`Hello Prime Care, please share details of the ${p.title} programme.`)}
                  target="_blank"
                  rel="noopener"
                  className="btn btn-primary mt-8"
                >
                  Ask for details <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {compact.map((p, i) => {
            const Icon = compactIcons[i % compactIcons.length];
            return (
              <article key={p.title} data-reveal style={{ "--d": `${i * 80}ms` } as React.CSSProperties} className="card flex flex-col p-7">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sky text-brand">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <p className="mt-6 text-xs font-bold tracking-[0.16em] text-mint uppercase">{p.tag}</p>
                <h3 className="mt-2 font-serif text-xl">{p.title}</h3>
                <p className="mt-2 text-sm text-muted">{p.body}</p>
                <ul className="mt-5 space-y-2 border-t border-line pt-5">
                  {p.includes.map((x) => (
                    <li key={x} className="flex gap-2 text-sm text-ink/80">
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand/70" aria-hidden /> {x}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

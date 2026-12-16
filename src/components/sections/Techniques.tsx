import Image from "next/image";
import Link from "next/link";
import { SectionHead } from "@/components/ui/SectionHead";
import { delay } from "@/components/ui/icons";
import { techniques } from "@/content/home";

export function Techniques() {
  return (
    <section id="techniques" className="section bg-surface">
      <div className="wrap">
        <SectionHead eyebrow="Advanced Care" title="Modern techniques." accent="Personal attention." lead="The right treatment for your condition, explained clearly and planned around your recovery." />
        <ul className="no-bar -mx-[var(--gutter)] mt-9 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {techniques.map((t, i) => (
            <li key={t.image} data-reveal style={delay(i * 80)} className="flex w-[78%] shrink-0 snap-start sm:w-auto">
              <Link href={t.href} className="card card-hover img-zoom flex w-full flex-col overflow-hidden">
                <div className="relative aspect-[4/3] overflow-hidden bg-plum-100">
                  <Image src={t.image} alt={t.alt} fill sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 78vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="text-[1.05rem] font-bold">{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{t.body}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SectionHead } from "@/components/ui/SectionHead";
import { delay } from "@/components/ui/icons";
import { treatmentHref } from "@/content/departments";
import { family } from "@/content/home";

/** Who we care for: people first, each with a short way to the treatment they need. */
export function Family() {
  return (
    <section id="family" className="section !pb-8">
      <div className="wrap">
        <SectionHead eyebrow="Who We Care For" title="Care at every" accent="stage of life" lead="Find yourself or someone you love, and go straight to the care they need." />
        <ul className="no-bar -mx-[var(--gutter)] mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-6 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-5 sm:gap-y-8 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {family.map((f, i) => (
            <li key={f.title} data-reveal style={delay(i * 90)} className="group flex w-[80%] shrink-0 snap-start flex-col pt-14 sm:w-auto">
              {/* The person stands in the panel, with the head free to rise above it */}
              <div className="relative h-[19.5rem] rounded-t-[1.6rem]" style={{ background: f.ground }}>
                <span aria-hidden className="absolute inset-0 rounded-[inherit] bg-[radial-gradient(60%_55%_at_50%_38%,rgb(255_255_255/0.85),transparent)]" />
                <div className="absolute inset-x-0 -top-14 bottom-0 [clip-path:inset(0_0_0_0)]">
                  <Image
                    src={f.image}
                    alt={f.alt}
                    width={f.size[0]}
                    height={f.size[1]}
                    sizes="320px"
                    className={`absolute bottom-0 h-full w-auto max-w-none origin-bottom transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.035] ${f.flush ? "right-0" : "left-1/2 -translate-x-1/2"}`}
                  />
                </div>
              </div>
              <div className="relative flex-1 rounded-b-[1.6rem] border border-t-0 border-line bg-white p-5 shadow-[0_18px_34px_-22px_rgb(54_16_59/0.35)]">
                <h3 className="text-[1.2rem] font-bold">{f.title}</h3>
                <p className="mt-1.5 text-[0.9rem] leading-relaxed text-muted">{f.body}</p>
                <ul className="mt-4 border-t border-line">
                  {f.links.map((l) => (
                    <li key={l.label} className="border-b border-line last:border-0">
                      <Link href={treatmentHref(l.dept, l.treatment)} className="group/row flex min-h-11 items-center justify-between gap-3 text-[0.9rem] font-semibold text-ink transition-colors hover:text-plum">
                        {l.label}
                        <ChevronRight className="h-4 w-4 text-plum transition-transform group-hover/row:translate-x-1" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { SectionHead } from "@/components/ui/SectionHead";
import { WhatsAppIcon } from "@/components/ui/SocialLinks";
import { delay } from "@/components/ui/icons";
import { careSteps, stories } from "@/content/home";
import { site, whatsappLink } from "@/content/site";
import { slot } from "@/lib/media";

/** Shown only once a real photo of the building or reception is supplied. */
export function Hospital() {
  const photo = slot("hospital");
  if (!photo) return null;
  return (
    <section id="hospital" className="section bg-lilac">
      <div className="wrap">
        <SectionHead eyebrow="Inside Prime Care" title="See our" accent="hospital" lead="Take a look around before your visit." />
        <div data-reveal className="relative mx-auto mt-8 aspect-[4/3] max-w-[54rem] overflow-hidden rounded-[1.75rem] shadow-[0_20px_40px_-20px_rgb(107_42_113/0.4)] sm:aspect-[21/9]">
          <Image src={photo} alt={`${site.name}, ${site.city}`} fill sizes="(min-width: 1024px) 870px, 94vw" className="object-cover" />
        </div>
        <div className="mt-6 text-center">
          <a href={site.social.youtube} target="_blank" rel="noopener" className="btn btn-primary">
            Watch us on YouTube
          </a>
        </div>
      </div>
    </section>
  );
}

/** Patients and nurses at each stage of a stay. */
export function CareSteps() {
  return (
    <section id="care" className="section">
      <div className="wrap">
        <SectionHead eyebrow="Your Stay With Us" title="Looked after" accent="at every step" lead="From the moment you arrive until you are well again at home." />
        <ol className="no-bar -mx-[var(--gutter)] mt-9 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {careSteps.map((s, i) => (
            <li key={s.image} data-reveal style={delay(i * 80)} className="img-zoom relative isolate flex aspect-[4/5] w-[78%] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-[1.25rem] p-5 text-white sm:w-auto">
              <Image src={s.image} alt={s.alt} fill sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 78vw" className="-z-20 object-cover" />
              <span aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[70%] bg-gradient-to-t from-[rgb(48_16_54/0.94)] via-[rgb(48_16_54/0.62)] to-transparent" />
              <h3 className="text-[1.15rem] font-bold !text-white">{s.title}</h3>
              <p className="mt-1.5 text-[0.88rem] leading-relaxed text-white/90">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Maternity() {
  return (
    <section id="maternity" className="section bg-lilac">
      <div className="wrap">
        <SectionHead eyebrow="Mother & Baby" title="Pregnancy care," accent="one team throughout" lead="From your first positive test to your baby's first check-up." />
        <div data-reveal className="relative mx-auto mt-8 aspect-[4/3] max-w-[50rem] overflow-hidden rounded-[1.5rem] sm:aspect-[16/9]">
          <Image src={"/images/generated/maternity.webp"} alt="A nurse tucking a blanket around a mother and her sleeping newborn" fill sizes="(min-width: 860px) 800px, 94vw" className="object-cover object-top" />
        </div>
        <p data-reveal className="mx-auto mt-6 max-w-[46rem] text-center text-[0.95rem] leading-relaxed text-muted">
          Antenatal check-ups in every trimester, closer monitoring when a pregnancy needs it, and normal or caesarean delivery led
          by a specialist obstetrician. After the birth, the same team looks after your recovery, feeding questions and your baby&apos;s early
          checks.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a href={whatsappLink("Hello Prime Care, I would like to know about maternity care.")} target="_blank" rel="noopener" className="btn btn-primary">
            <WhatsAppIcon className="h-[1.15rem] w-[1.15rem]" /> Talk to our maternity team
          </a>
          <Link href="/departments/obstetrics-gynaecology" className="btn btn-outline">
            See maternity care <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Renders only when real, consented reviews are added to content/home.ts. */
export function Stories() {
  if (!stories.length) return null;
  return (
    <section id="stories" className="section bg-lilac">
      <div className="wrap">
        <SectionHead eyebrow="Patient Stories" title="In our patients'" accent="own words" />
        <ul className="no-bar -mx-[var(--gutter)] mt-9 flex snap-x gap-4 overflow-x-auto px-[var(--gutter)] pb-3">
          {stories.map((s) => (
            <li key={s.name + s.treatment} className="card flex w-[19rem] shrink-0 snap-start flex-col p-6">
              <Quote className="h-6 w-6 text-plum-400" aria-hidden />
              <p className="mt-3 text-[0.92rem] leading-relaxed text-ink/85">{s.quote}</p>
              <p className="mt-auto pt-5 font-head font-bold">{s.name}</p>
              <p className="text-[0.8rem] text-muted">{s.treatment}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

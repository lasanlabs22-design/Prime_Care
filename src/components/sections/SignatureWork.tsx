import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Check } from "lucide-react";
import { Icon3D } from "@/components/ui/Icon3D";
import { SectionHead } from "@/components/ui/SectionHead";
import { delay, deptTone } from "@/components/ui/icons";
import { signatureWork } from "@/content/home";
import { whatsappLink } from "@/content/site";

/** The centrepiece: the treatments we lead, and what they change for the patient. */
export function SignatureWork() {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <SectionHead eyebrow="Signature Treatments" title="Advanced treatment," accent="human care" lead="The treatments we lead, how they are done, and what they change for you." />

        <div className="mt-10 space-y-6 lg:space-y-8">
          {signatureWork.map((s, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={s.department} data-reveal className="relative isolate overflow-hidden rounded-[1.75rem] text-white shadow-[0_24px_50px_-24px_rgb(54_16_59/0.55)]" style={{ background: s.ground }}>
                <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(46%_70%_at_18%_0%,rgb(255_255_255/0.2),transparent)]" />
                <div className={`grid grid-cols-[minmax(0,1fr)] ${flip ? "lg:grid-cols-[minmax(0,1fr)_25rem]" : "lg:grid-cols-[25rem_minmax(0,1fr)]"}`}>
                  {/* Patient photograph, melting into the panel colour */}
                  <div className={`relative aspect-square overflow-hidden sm:aspect-[4/3] lg:aspect-auto [mask-image:linear-gradient(to_bottom,black_70%,transparent)] ${flip ? "lg:order-2 lg:[mask-image:linear-gradient(to_left,black_72%,transparent)]" : "lg:[mask-image:linear-gradient(to_right,black_72%,transparent)]"}`}>
                    <Image src={s.image} alt={s.alt} fill sizes="(min-width: 1024px) 440px, 94vw" className="object-cover object-top lg:object-center" />
                  </div>

                  {/* Work */}
                  <div className="p-5 sm:p-8 lg:p-10">
                    <p className="eyebrow eyebrow-light">{s.label}</p>
                    <h3 className="mt-4 font-hero text-[clamp(1.65rem,3vw,2.35rem)] leading-[1.12] font-extrabold !text-white">
                      {s.title[0]} <span className="block text-white/75">{s.title[1]}</span>
                    </h3>
                    <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-white/85">{s.body}</p>

                    <ul className="no-bar -mx-5 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
                      {s.works.map((w, k) => (
                          <li key={w.title} style={delay(k * 80)} className="flex w-[80%] shrink-0 snap-start flex-col rounded-2xl bg-white p-4 md:w-auto text-ink shadow-[0_10px_24px_-14px_rgb(0_0_0/0.5)]">
                            <div className="flex items-center gap-3 md:block">
                              <Icon3D name={w.icon} tone={deptTone[s.department]} className="mt-1.5 h-[3.75rem] w-[3.75rem] md:h-[4.25rem] md:w-[4.25rem]" />
                              <h4 className="text-[0.98rem] leading-snug font-bold md:mt-3.5">{w.title}</h4>
                            </div>
                            <p className="mt-2 text-[0.84rem] leading-relaxed text-muted">{w.how}</p>
                            <p className="mt-auto pt-3">
                              <span className="flex gap-2 border-t border-line pt-3 text-[0.84rem] leading-snug font-semibold">
                                <Check className="mt-px h-4 w-4 shrink-0 text-accent-deep" strokeWidth={2.6} aria-hidden /> {w.gain}
                              </span>
                            </p>
                          </li>
                      ))}
                    </ul>

                    <div className="mt-5 grid grid-cols-2 gap-3 sm:flex [&>.btn]:max-sm:px-2">
                      <a href={whatsappLink(`Hello Prime Care, I would like an appointment for ${s.label}.`)} target="_blank" rel="noopener" className="btn btn-white">
                        <CalendarCheck className="h-4 w-4" aria-hidden /> Book a visit
                      </a>
                      <Link href={`/departments/${s.department}`} className="btn btn-ghost-white">
                        All treatments <ArrowRight className="h-4 w-4" aria-hidden />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-[0.82rem] text-muted">
          General information only. The right treatment, hospital stay and results differ from person to person and are decided after a consultation.
        </p>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowUpRight, GraduationCap, MessageCircle } from "lucide-react";
import { DoctorPortrait } from "@/components/ui/DoctorPortrait";
import { SectionHead } from "@/components/ui/SectionHead";
import { getDepartment } from "@/content/departments";
import { doctors } from "@/content/doctors";
import { whatsappLink } from "@/content/site";

export function Doctors() {
  return (
    <section id="doctors" className="relative overflow-hidden bg-night py-24 text-white lg:py-36">
      <div className="dot-field absolute inset-0" aria-hidden />
      <div aria-hidden className="absolute -top-40 left-1/2 h-[40rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(47_124_240/0.35),transparent)]" />

      <div className="wrap relative">
        <SectionHead
          light
          eyebrow="The doctors behind Prime Care"
          title={
            <>
              Two specialists. <em className="text-sky-300">Every step</em> handled personally.
            </>
          }
          lead="At Prime Care you are not passed between strangers. The consultant who examines you plans your treatment, performs your procedure and sees you through recovery."
        />

        <div className="mt-20 space-y-24 lg:space-y-32">
          {doctors.map((d, i) => {
            const dept = getDepartment(d.department);
            return (
              <article key={d.slug} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
                <div data-reveal className={`relative ${i % 2 ? "lg:order-2" : ""}`}>
                  <DoctorPortrait doctor={d} className="aspect-[4/5] rounded-[2.25rem] shadow-[0_60px_120px_-40px_rgb(0_0_0/0.6)]" />
                  <div className="absolute -bottom-6 left-6 right-6 flex items-center gap-4 rounded-2xl bg-white p-4 text-ink shadow-xl sm:left-auto sm:right-8 sm:w-72">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sky text-brand">
                      <GraduationCap className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="leading-tight">
                      <span className="block text-sm font-bold">{d.qualifications.join(", ")}</span>
                      <span className="block text-xs text-muted">{dept?.name}</span>
                    </span>
                  </div>
                </div>

                <div data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
                  <p className="text-sm font-bold tracking-[0.18em] text-sky-300 uppercase">{d.role}</p>
                  <h3 className="mt-4 text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.02] text-white">{d.name}</h3>
                  <p className="mt-6 text-lead text-white/75">{d.intro}</p>

                  <p className="mt-10 text-xs font-bold tracking-[0.2em] text-white/50 uppercase">What {d.shortName} brings</p>
                  <ol className="mt-5 space-y-5">
                    {d.brings.map((b, k) => (
                      <li key={b.title} className="flex gap-5 border-t border-white/10 pt-5">
                        <span className="font-serif text-2xl leading-none text-sky-300">0{k + 1}</span>
                        <span>
                          <span className="block font-bold text-white">{b.title}</span>
                          <span className="mt-1 block text-sm text-white/65">{b.body}</span>
                        </span>
                      </li>
                    ))}
                  </ol>

                  <ul className="mt-8 flex flex-wrap gap-2">
                    {d.focus.map((f) => (
                      <li key={f} className="rounded-full bg-white/[0.08] px-3.5 py-1.5 text-sm text-white/85 ring-1 ring-white/10">
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-10 flex flex-wrap gap-3">
                    <a href={whatsappLink(`Hello Prime Care, I would like an appointment with ${d.name}.`)} target="_blank" rel="noopener" className="btn btn-light">
                      <MessageCircle className="h-4 w-4" aria-hidden /> Book with {d.shortName}
                    </a>
                    <Link href={`/doctors/${d.slug}`} className="btn btn-outline-light">
                      Full profile <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

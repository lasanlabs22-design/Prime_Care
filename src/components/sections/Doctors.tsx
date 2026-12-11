import Link from "next/link";
import { ArrowRight, BadgeCheck, CalendarCheck, GraduationCap, MessageCircle, Phone } from "lucide-react";
import { DoctorPortrait } from "@/components/ui/DoctorPortrait";
import { SectionHead } from "@/components/ui/SectionHead";
import { delay } from "@/components/ui/icons";
import { getDepartment } from "@/content/departments";
import { doctors } from "@/content/doctors";
import { site, whatsappLink } from "@/content/site";

export function Doctors() {
  return (
    <section id="doctors" className="section">
      <div className="wrap">
        <SectionHead
          eyebrow="Our Doctors"
          title="Meet the specialists behind Prime Care"
          lead="The consultant who examines you plans your treatment, performs your procedure and sees you through recovery."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {doctors.map((d, i) => {
            const dept = getDepartment(d.department);
            return (
              <article key={d.slug} data-reveal style={delay(i * 120)} className="card card-hover flex flex-col overflow-hidden">
                <div className="grid sm:grid-cols-[13rem_1fr]">
                  <div className="relative">
                    <DoctorPortrait doctor={d} className="aspect-[4/3] h-full w-full sm:aspect-auto sm:min-h-[17rem]" />
                    <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-lg bg-white/95 px-2.5 py-1.5 text-xs font-semibold text-accent shadow">
                      <BadgeCheck className="h-4 w-4" aria-hidden /> Consultant
                    </span>
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold tracking-wide text-accent uppercase">{dept?.name}</p>
                    <h3 className="mt-1 font-head text-2xl font-semibold">{d.name}</h3>
                    <p className="mt-1 text-sm text-muted">{d.role}</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {d.qualifications.map((q) => (
                        <li key={q} className="pill">
                          <GraduationCap className="h-3.5 w-3.5" aria-hidden /> {q}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-sm text-ink/80">{d.intro}</p>
                  </div>
                </div>

                <div className="border-t border-line p-6">
                  <p className="font-head text-sm font-semibold text-ink">What {d.shortName} brings</p>
                  <ul className="mt-3 space-y-2.5">
                    {d.brings.map((b, k) => (
                      <li key={b.title} className="flex gap-3 rounded-xl bg-lilac p-3.5">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-brand font-head text-xs font-semibold text-white">0{k + 1}</span>
                        <span>
                          <span className="block font-head text-sm font-semibold text-brand">{b.title}</span>
                          <span className="mt-0.5 block text-sm text-muted">{b.body}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 font-head text-sm font-semibold text-ink">Treats</p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {d.focus.map((f) => (
                      <li key={f} className="rounded-md border border-line px-2.5 py-1 text-xs text-ink/80">
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto grid grid-cols-2 gap-2 border-t border-line bg-[#fdfafd] p-4 sm:grid-cols-[1fr_auto_auto]">
                  <a href={whatsappLink(`Hello Prime Care, I would like an appointment with ${d.name}.`)} target="_blank" rel="noopener" className="btn btn-primary col-span-2 sm:col-span-1">
                    <CalendarCheck className="h-4 w-4" aria-hidden /> Book Appointment
                  </a>
                  <a href={site.phoneHref} className="btn btn-outline" aria-label={`Call to book with ${d.name}`}>
                    <Phone className="h-4 w-4" aria-hidden /> Call
                  </a>
                  <Link href={`/doctors/${d.slug}`} className="btn bg-mintsoft text-accent-deep hover:bg-accent hover:text-white">
                    Profile <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <p data-reveal className="mt-8 flex items-center justify-center gap-2 text-center text-sm text-muted">
          <MessageCircle className="h-4 w-4 text-accent" aria-hidden /> Orthopaedic and urology consultations are also available. Call us for consultant timings.
        </p>
      </div>
    </section>
  );
}

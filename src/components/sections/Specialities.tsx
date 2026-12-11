import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck } from "lucide-react";
import { SectionHead } from "@/components/ui/SectionHead";
import { delay, deptIcon } from "@/components/ui/icons";
import { departments } from "@/content/departments";
import { getDoctor } from "@/content/doctors";

export function Specialities() {
  return (
    <section id="specialities" className="section bg-lilac">
      <div className="wrap">
        <SectionHead
          eyebrow="Our Specialities"
          title="Specialist departments under one roof"
          lead="Focused departments with clear pathways for diagnosis, treatment and recovery."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((d, i) => {
            const Icon = deptIcon[d.icon];
            const lead = d.lead ? getDoctor(d.lead) : undefined;
            return (
              <Link key={d.slug} href={`/departments/${d.slug}`} data-reveal style={delay(i * 70)} className="card card-hover img-zoom group flex flex-col overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={d.image} alt={d.imageAlt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/50 to-transparent" />
                </div>
                <div className="relative flex flex-1 flex-col p-6 pt-10">
                  <span className="absolute -top-8 left-6 grid h-16 w-16 place-items-center rounded-2xl bg-white text-accent shadow-lg ring-1 ring-line transition-colors group-hover:bg-accent group-hover:text-white">
                    <Icon className="h-7 w-7" aria-hidden />
                  </span>
                  <h3 className="text-h3">{d.name}</h3>
                  <p className="mt-2 text-sm text-muted">{d.summary}</p>
                  {lead ? <p className="mt-4 pill w-fit">Led by {lead.name}</p> : null}
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 font-head text-sm font-semibold text-brand">
                    Read more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            );
          })}

          <div data-reveal style={delay(departments.length * 70)} className="relative flex flex-col justify-center overflow-hidden rounded-[1.25rem] bg-brand p-8 text-white">
            <div aria-hidden className="absolute -right-16 -bottom-16 h-56 w-56 rounded-full bg-accent/30" />
            <p className="eyebrow !text-[#7fd6d2]">Not sure where to start?</p>
            <h3 className="mt-3 font-head text-2xl font-semibold !text-white">Talk to our front desk</h3>
            <p className="mt-3 text-sm text-white/75">Tell us your symptoms and we will book you with the right consultant.</p>
            <Link href="/contact#book" className="btn btn-white relative mt-6 w-fit">
              <CalendarCheck className="h-4 w-4" aria-hidden /> Book Appointment
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

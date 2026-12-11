import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHead } from "@/components/ui/SectionHead";
import { deptIcon } from "@/components/ui/icons";
import { departments } from "@/content/departments";
import { getDoctor } from "@/content/doctors";

const spans = ["lg:col-span-3 lg:row-span-2", "lg:col-span-3", "lg:col-span-3", "lg:col-span-3", "lg:col-span-3"];

export function Specialities() {
  return (
    <section id="specialities" className="py-24 lg:py-36">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHead
            eyebrow="Specialities"
            title={
              <>
                Specialist care, <em className="text-brand">under one roof.</em>
              </>
            }
            lead="From pregnancy to surgery, bones to kidneys: focused departments with clear pathways for diagnosis, treatment and recovery."
          />
        </div>

        <div className="mt-16 grid auto-rows-[minmax(17rem,auto)] gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {departments.map((d, i) => {
            const Icon = deptIcon[d.icon];
            const lead = d.lead ? getDoctor(d.lead) : undefined;
            const big = i === 0;
            return (
              <Link
                key={d.slug}
                href={`/departments/${d.slug}`}
                data-reveal
                style={{ "--d": `${i * 80}ms` } as React.CSSProperties}
                className={`img-zoom group relative isolate flex min-h-[19rem] flex-col justify-end overflow-hidden rounded-[2rem] p-7 text-white ${spans[i]} ${big ? "sm:col-span-2 lg:min-h-[40rem]" : ""}`}
              >
                <Image src={d.image} alt={d.imageAlt} fill sizes={big ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"} className="-z-10 object-cover" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#041a3d]/90 via-[#041a3d]/35 to-[#041a3d]/5" />
                <span className="absolute top-6 left-6 grid h-12 w-12 place-items-center rounded-2xl bg-[#041a3d]/45 ring-1 ring-white/20 backdrop-blur-md">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="absolute top-6 right-6 grid h-11 w-11 place-items-center rounded-full bg-white text-brand transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="h-5 w-5" aria-hidden />
                </span>
                <h3 className={`${big ? "text-[clamp(2rem,3.4vw,3rem)]" : "text-h3"} leading-tight`}>{d.name}</h3>
                <p className={`mt-2 max-w-md text-white/75 ${big ? "text-lead" : "text-sm"}`}>{d.summary}</p>
                {lead ? (
                  <p className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold backdrop-blur-md">
                    Led by {lead.name}, {lead.qualifications[1]}
                  </p>
                ) : null}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

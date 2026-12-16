import Image from "next/image";
import { CountUp } from "@/components/ui/CountUp";
import { Icon3D } from "@/components/ui/Icon3D";
import { SectionHead } from "@/components/ui/SectionHead";
import { delay } from "@/components/ui/icons";
import { departments } from "@/content/departments";
import { doctors } from "@/content/doctors";
import { promises } from "@/content/home";

export function Promises() {
  return (
    <section id="promises" className="bg-lilac py-12 lg:py-16">
      <div className="wrap">
        <SectionHead eyebrow="Our Commitment" title="The Prime Care" accent="3 Promises" lead="What you can expect every time you walk through our doors." />
        <ul className="mt-9 grid gap-4 lg:grid-cols-3">
          {promises.map((p, i) => (
            <li key={p.image} data-reveal style={delay(i * 90)} className="img-zoom overflow-hidden rounded-[1.4rem] bg-white shadow-[0_2px_10px_rgb(107_42_113/0.07)] transition-shadow duration-300 hover:shadow-[0_22px_40px_-18px_rgb(107_42_113/0.35)] sm:max-lg:grid sm:max-lg:grid-cols-2 sm:max-lg:items-center">
              <div className="relative">
                <div className="relative aspect-[3/2] overflow-hidden bg-plum-100">
                  <Image src={p.image} alt={p.alt} fill sizes="(min-width: 1024px) 370px, (min-width: 640px) 48vw, 94vw" className="object-cover" />
                </div>
                <span className="absolute -bottom-3.5 left-6 rounded-full bg-white px-3.5 py-1.5 text-[0.68rem] leading-snug font-bold tracking-[0.1em] text-plum uppercase shadow-[0_6px_16px_-6px_rgb(54_16_59/0.4)] sm:max-lg:bottom-4">Promise {i + 1}</span>
              </div>
              <div className="px-6 pt-8 pb-6 sm:max-lg:pt-6">
                <h3 className="text-[1.12rem] leading-snug font-bold">
                  {p.title[0]} <br className="max-sm:hidden" />
                  {p.title[1]}
                </h3>
                <span className="mt-3 block h-0.5 w-[4.5rem]" style={{ background: p.color }} />
                <p className="mt-3 text-[0.92rem] leading-relaxed text-muted">{p.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const treatments = departments.reduce((n, d) => n + d.procedures.length, 0);

const stats = [
  { icon: "coat", tone: "indigo", value: <CountUp value={doctors.length} />, label: "Lead Consultants" },
  { icon: "stethoscope", tone: "teal", value: <CountUp value={departments.length} />, label: "Specialities" },
  { icon: "heart-monitor", tone: "rose", value: <CountUp value={treatments} />, label: "Treatments" },
] as const;

export function Stats() {
  return (
    <section aria-label="Prime Care at a glance" className="pt-12 pb-2">
      <ul className="wrap grid max-w-[52rem] grid-cols-3 gap-2.5 sm:gap-4">
        {stats.map((s, i) => (
          <li key={s.label} data-reveal style={delay(i * 80)} className="card !rounded-[1.4rem] flex flex-col items-center px-1.5 py-5 sm:px-3 sm:py-6 text-center">
            <Icon3D name={s.icon} tone={s.tone} className="mt-1 h-14 w-14 sm:h-[4.75rem] sm:w-[4.75rem]" />
            <p className="mt-3 font-head text-[1.75rem] leading-none font-extrabold tracking-tight text-plum">{s.value}</p>
            <p className="mt-2.5 text-[0.68rem] font-bold tracking-[0.09em] text-plum-600 uppercase">{s.label}</p>
            <span className="mt-4 h-[3px] w-14 rounded-full bg-[linear-gradient(90deg,var(--plum-400),var(--plum-600))]" />
          </li>
        ))}
      </ul>
    </section>
  );
}

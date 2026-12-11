import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CircleCheck, Clock, HeartHandshake, Stethoscope, UserRound } from "lucide-react";
import { delay } from "@/components/ui/icons";
import { departments } from "@/content/departments";
import { doctors } from "@/content/doctors";
import { site } from "@/content/site";

const points = [
  "Specialist consultants in Gynaecology, General Surgery and Urology",
  "Normal delivery, C-section and high-risk pregnancy care",
  "Laparoscopic and day-care surgery options where suitable",
  "Clear treatment plan and costs explained before admission",
  "Help with health insurance and cashless claims",
  "Follow-up care until you are fully recovered",
];

const treatments = departments.reduce((n, d) => n + d.procedures.length, 0);

const stats = [
  { icon: Stethoscope, value: String(departments.length), label: "Specialities" },
  { icon: UserRound, value: String(doctors.length), label: "Lead consultants" },
  { icon: HeartHandshake, value: `${treatments}+`, label: "Treatments" },
  { icon: Clock, value: "24 hrs", label: "Open daily" },
];

export function About() {
  return (
    <section id="about" className="section">
      <div className="wrap grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div data-reveal className="relative pb-10 sm:pr-10">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
            <Image src="/images/reception.jpg" alt="Bright hospital reception and waiting area" fill sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover" />
          </div>
          <div className="absolute right-0 bottom-0 w-1/2 overflow-hidden rounded-2xl border-[6px] border-white shadow-xl">
            <div className="relative aspect-[4/3]">
              <Image src="/images/newborn.jpg" alt="A newborn sleeping peacefully" fill sizes="25vw" className="object-cover" />
            </div>
          </div>
          <div className="absolute bottom-6 left-6 rounded-2xl bg-brand p-5 text-white shadow-xl">
            <p className="font-head text-3xl font-bold">24 hrs</p>
            <p className="text-xs text-white/75">{site.tagline}</p>
          </div>
        </div>

        <div>
          <div data-reveal>
            <p className="eyebrow">About Prime Care Hospital</p>
            <h2 className="mt-3 text-h2">
              Committed to care, <span className="text-brand">at every stage of life</span>
            </h2>
            <span className="title-bar" />
            <p className="mt-6 text-lead text-muted">
              Prime Care Hospital is a multi speciality hospital in Tirupati, known for women&apos;s health and surgical care.
              Patients are seen, treated and followed up by the same specialist consultants, with every step explained clearly.
            </p>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {points.map((p, i) => (
              <li key={p} data-reveal style={delay(i * 50)} className="flex gap-3 text-sm font-medium text-ink/85">
                <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden /> {p}
              </li>
            ))}
          </ul>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.label} data-reveal style={delay(i * 70)} className="card p-4 text-center">
                <s.icon className="mx-auto h-5 w-5 text-accent" aria-hidden />
                <p className="mt-2 font-head text-2xl font-bold text-brand">{s.value}</p>
                <p className="text-xs text-muted">{s.label}</p>
              </div>
            ))}
          </div>
          <Link href="/contact" data-reveal className="btn btn-primary mt-8">
            Contact the hospital <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}

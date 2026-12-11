import Image from "next/image";
import { BadgeCheck, HeartHandshake, MapPin, ShieldCheck } from "lucide-react";
import { journey } from "@/content/offers";

const reasons = [
  { icon: BadgeCheck, title: "Consultant-led, always", body: "You see a specialist with a postgraduate surgical degree, not a rotating roster." },
  { icon: ShieldCheck, title: "A plan before treatment", body: "Diagnosis, options, expected stay and recovery explained before anything begins." },
  { icon: HeartHandshake, title: "Care through recovery", body: "Follow-up visits and dressing reviews with the same team that treated you." },
  { icon: MapPin, title: "Central & easy to reach", body: "On SGS Arts College Road, convenient from across Tirupati." },
];

export function WhyUs() {
  return (
    <section className="bg-paper py-24 lg:py-36">
      <div className="wrap grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div data-reveal className="relative">
          <div className="relative aspect-[5/6] overflow-hidden rounded-[2.5rem]">
            <Image src="/images/ward.jpg" alt="Bright, clean in-patient beds by a window" fill sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover" />
          </div>
          <div className="absolute -right-3 -bottom-8 w-60 overflow-hidden rounded-3xl border-[6px] border-paper shadow-2xl sm:-right-8 sm:w-72">
            <div className="relative aspect-[4/3]">
              <Image src="/images/newborn.jpg" alt="A newborn sleeping peacefully" fill sizes="18rem" className="object-cover" />
            </div>
          </div>
        </div>

        <div>
          <div data-reveal>
            <p className="eyebrow">Why Prime Care</p>
            <h2 className="mt-5 text-h2">
              The reassurance of <em className="text-brand">knowing your doctor.</em>
            </h2>
            <p className="mt-5 text-lead text-muted">
              Big-hospital standards of care, with the attention of a hospital where the consultants know every patient by name.
            </p>
          </div>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {reasons.map((r, i) => (
              <li key={r.title} data-reveal style={{ "--d": `${i * 80}ms` } as React.CSSProperties}>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-brand shadow-[0_0_0_1px_var(--line)]">
                  <r.icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-4 font-sans text-base font-bold tracking-normal">{r.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{r.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap mt-28 lg:mt-36">
        <div data-reveal className="max-w-2xl">
          <p className="eyebrow">Your journey</p>
          <h2 className="mt-5 text-h2">Four calm steps, from worry to well.</h2>
        </div>
        <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          <span aria-hidden className="absolute top-7 right-0 left-0 hidden h-px bg-gradient-to-r from-brand/0 via-brand/40 to-brand/0 md:block" />
          {journey.map((s, i) => (
            <li key={s.step} data-reveal style={{ "--d": `${i * 120}ms` } as React.CSSProperties} className="relative">
              <span className="relative grid h-14 w-14 place-items-center rounded-full bg-white font-serif text-lg text-brand shadow-[0_0_0_1px_var(--line),0_14px_30px_-14px_rgb(10_91_211/0.5)]">
                {s.step}
              </span>
              <h3 className="mt-6 font-serif text-2xl">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

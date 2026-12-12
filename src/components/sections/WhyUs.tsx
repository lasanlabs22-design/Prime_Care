import { BadgeCheck, BedDouble, ClipboardList, FileCheck2, HeartHandshake, Siren, ArrowRight } from "lucide-react";
import { ParticleLogo } from "@/components/particles/ParticleLogo";
import { SectionHead } from "@/components/ui/SectionHead";
import { delay } from "@/components/ui/icons";
import { journey } from "@/content/offers";

const reasons = [
  { icon: BadgeCheck, title: "Specialist consultants", body: "You are seen by doctors with postgraduate (MS) surgical qualifications in their speciality." },
  { icon: ClipboardList, title: "A clear plan first", body: "Diagnosis, options, expected hospital stay and recovery are explained before treatment begins." },
  { icon: BedDouble, title: "Comfortable stay", body: "Clean, bright rooms and attentive nursing through admission and recovery." },
  { icon: Siren, title: "Round-the-clock care", body: "Deliveries, admissions and emergencies handled at any hour." },
  { icon: FileCheck2, title: "Insurance assistance", body: "Our front desk helps with policy checks, pre-authorisation and claim paperwork." },
  { icon: HeartHandshake, title: "Care through recovery", body: "Follow-up visits and reviews with the same team that treated you." },
];

export function WhyUs() {
  return (
    <section className="section relative overflow-hidden bg-brand">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(70%_80%_at_100%_0%,rgb(0_158_154/0.35),transparent_60%),radial-gradient(60%_70%_at_0%_100%,rgb(232_117_118/0.18),transparent_60%)]" />
      <div className="absolute inset-y-0 right-0 hidden w-[52%] opacity-70 md:block">
        <ParticleLogo tint="#ffffff" opacity={0.22} count={14000} fit={0.85} coverage={0.6} />
      </div>

      <div className="wrap relative">
        <SectionHead light eyebrow="Why choose Prime Care" title="Care you can count on" lead="What patients and families can expect from us, every time." />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <div key={r.title} data-reveal style={delay(i * 70)} className="rounded-[1.25rem] border border-white/15 bg-white/[0.07] p-7 backdrop-blur-sm transition-colors hover:bg-white/[0.12]">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-brand">
                <r.icon className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-5 font-head text-lg font-semibold !text-white">{r.title}</h3>
              <p className="mt-2 text-sm text-white/70">{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Journey() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead eyebrow="How it works" title="Your treatment journey at Prime Care" lead="Four simple steps, from your first call to full recovery." />
        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {journey.map((s, i) => (
            <li key={s.step} data-reveal style={delay(i * 100)} className="card card-hover relative p-7">
              <span className="font-head text-5xl font-bold text-lilac [-webkit-text-stroke:1.5px_var(--brand)]">{s.step}</span>
              <h3 className="mt-4 text-h3">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.body}</p>
              {i < journey.length - 1 ? (
                <span className="absolute top-1/2 -right-5 z-10 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-accent text-white shadow-lg lg:grid">
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

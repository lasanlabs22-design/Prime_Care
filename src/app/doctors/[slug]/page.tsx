import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, GraduationCap, MessageCircle, Stethoscope } from "lucide-react";
import { Appointment } from "@/components/sections/Appointment";
import { DoctorPortrait } from "@/components/ui/DoctorPortrait";
import { getDepartment } from "@/content/departments";
import { doctors, getDoctor } from "@/content/doctors";
import { site, whatsappLink } from "@/content/site";

export function generateStaticParams() {
  return doctors.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/doctors/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = getDoctor(slug);
  if (!d) return {};
  return {
    title: `${d.name}, ${d.qualifications.join(", ")} | ${d.role}`,
    description: `${d.name} (${d.qualifications.join(", ")}), ${d.role} at ${site.name}, Tirupati. ${d.intro}`,
    alternates: { canonical: `/doctors/${d.slug}` },
  };
}

export default async function DoctorPage({ params }: PageProps<"/doctors/[slug]">) {
  const { slug } = await params;
  const d = getDoctor(slug);
  if (!d) notFound();
  const dept = getDepartment(d.department);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: d.name,
    description: d.intro,
    medicalSpecialty: dept?.name,
    hasCredential: d.qualifications,
    worksFor: { "@type": "Hospital", name: site.name },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="relative overflow-hidden bg-night pt-28 pb-20 text-white lg:pt-36 lg:pb-28">
        <div className="dot-field absolute inset-0" aria-hidden />
        <div aria-hidden className="absolute -top-40 right-0 h-[36rem] w-[50rem] rounded-full bg-[radial-gradient(closest-side,rgb(47_124_240/0.35),transparent)]" />
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div data-hero>
            <DoctorPortrait doctor={d} priority className="aspect-[4/5] rounded-[2.25rem] shadow-[0_60px_120px_-40px_rgb(0_0_0/0.6)]" />
          </div>
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-white/50" data-hero>
              <Link href="/" className="hover:text-white">Home</Link> <span aria-hidden>/</span>{" "}
              <Link href="/#doctors" className="hover:text-white">Our doctors</Link>
            </nav>
            <p data-hero style={{ "--d": "80ms" } as React.CSSProperties} className="mt-6 text-sm font-bold tracking-[0.18em] text-sky-300 uppercase">
              {d.role}
            </p>
            <h1 data-hero style={{ "--d": "160ms" } as React.CSSProperties} className="mt-4 text-display text-white">
              {d.name}
            </h1>
            <ul data-hero style={{ "--d": "240ms" } as React.CSSProperties} className="mt-6 flex flex-wrap gap-2">
              {d.qualifications.map((q) => (
                <li key={q} className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold ring-1 ring-white/15">
                  <GraduationCap className="h-4 w-4 text-sky-300" aria-hidden /> {q}
                </li>
              ))}
              {dept ? (
                <li>
                  <Link href={`/departments/${dept.slug}`} className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold ring-1 ring-white/15 hover:bg-white/15">
                    <Stethoscope className="h-4 w-4 text-sky-300" aria-hidden /> {dept.name}
                  </Link>
                </li>
              ) : null}
            </ul>
            <p data-hero style={{ "--d": "320ms" } as React.CSSProperties} className="mt-8 max-w-xl text-lead text-white/75">
              {d.intro}
            </p>
            <div data-hero style={{ "--d": "400ms" } as React.CSSProperties} className="mt-9 flex flex-wrap gap-3">
              <a href="#book" className="btn btn-light">
                Book with {d.shortName} <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
              <a href={whatsappLink(`Hello Prime Care, I would like an appointment with ${d.name}.`)} target="_blank" rel="noopener" className="btn btn-outline-light">
                <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div data-reveal>
            <p className="eyebrow">About</p>
            <h2 className="mt-5 text-h2">
              Meet <em className="text-brand">{d.shortName}</em>
            </h2>
            {d.about.map((p) => (
              <p key={p.slice(0, 24)} className="mt-6 text-lead text-muted">
                {p}
              </p>
            ))}
          </div>
          <div data-reveal style={{ "--d": "120ms" } as React.CSSProperties} className="card p-8 lg:p-10">
            <p className="text-xs font-bold tracking-[0.2em] text-muted uppercase">Areas of focus</p>
            <ul className="mt-6 grid gap-3">
              {d.focus.map((f) => (
                <li key={f} className="flex items-center gap-3 border-b border-line pb-3 font-semibold">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden /> {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 lg:py-28">
        <div className="wrap">
          <div data-reveal className="max-w-2xl">
            <p className="eyebrow">What {d.shortName} brings</p>
            <h2 className="mt-5 text-h2">Expertise you can feel at every visit.</h2>
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {d.brings.map((b, i) => (
              <li key={b.title} data-reveal style={{ "--d": `${i * 100}ms` } as React.CSSProperties} className="card p-8">
                <span className="font-serif text-4xl text-brand">0{i + 1}</span>
                <h3 className="mt-6 font-serif text-2xl">{b.title}</h3>
                <p className="mt-3 text-muted">{b.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Appointment defaultDept={d.department} defaultDoctor={d.slug} />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, CircleCheck, MessageCircle } from "lucide-react";
import { Appointment } from "@/components/sections/Appointment";
import { DoctorPortrait } from "@/components/ui/DoctorPortrait";
import { deptIcon } from "@/components/ui/icons";
import { departments, getDepartment } from "@/content/departments";
import { getDoctor } from "@/content/doctors";
import { whatsappLink } from "@/content/site";

export function generateStaticParams() {
  return departments.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/departments/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = getDepartment(slug);
  if (!d) return {};
  return {
    title: `${d.name} in Tirupati`,
    description: `${d.summary} ${d.procedures.map((p) => p.name).slice(0, 6).join(", ")} at Prime Care Hospital, Tirupati.`,
    alternates: { canonical: `/departments/${d.slug}` },
  };
}

export default async function DepartmentPage({ params }: PageProps<"/departments/[slug]">) {
  const { slug } = await params;
  const d = getDepartment(slug);
  if (!d) notFound();
  const lead = d.lead ? getDoctor(d.lead) : undefined;
  const Icon = deptIcon[d.icon];
  const others = departments.filter((x) => x.slug !== d.slug);

  return (
    <>
      <section className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-20">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_90%_0%,#dceafe_0%,transparent_70%)]" />
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-muted" data-hero>
              <Link href="/" className="hover:text-brand">Home</Link> <span aria-hidden>/</span>{" "}
              <Link href="/#specialities" className="hover:text-brand">Specialities</Link>
            </nav>
            <p data-hero className="chip mt-6">
              <Icon className="h-4 w-4" aria-hidden /> {d.short}
            </p>
            <h1 data-hero style={{ "--d": "100ms" } as React.CSSProperties} className="mt-6 text-display">
              {d.name}
            </h1>
            <p data-hero style={{ "--d": "200ms" } as React.CSSProperties} className="mt-6 max-w-xl text-lead text-muted">
              {d.intro}
            </p>
            <div data-hero style={{ "--d": "300ms" } as React.CSSProperties} className="mt-9 flex flex-wrap gap-3">
              <a href="#book" className="btn btn-primary">
                Book a consultation <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
              <a href={whatsappLink(`Hello Prime Care, I have a question about ${d.name}.`)} target="_blank" rel="noopener" className="btn btn-ghost">
                <MessageCircle className="h-4 w-4" aria-hidden /> Ask on WhatsApp
              </a>
            </div>
          </div>
          <div data-hero style={{ "--d": "150ms" } as React.CSSProperties} className="relative aspect-[5/4] overflow-hidden rounded-[2.5rem] shadow-[0_60px_120px_-50px_rgb(6_48_110/0.5)]">
            <Image src={d.image} alt={d.imageAlt} fill priority sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover" />
          </div>
        </div>
      </section>

      {lead ? (
        <section className="pb-8">
          <div className="wrap">
            <div data-reveal className="grid overflow-hidden rounded-[2.25rem] bg-night text-white lg:grid-cols-[22rem_1fr]">
              <DoctorPortrait doctor={lead} className="aspect-[4/3] lg:aspect-auto lg:min-h-[26rem]" />
              <div className="p-8 lg:p-12">
                <p className="text-xs font-bold tracking-[0.2em] text-sky-300 uppercase">Lead consultant</p>
                <h2 className="mt-3 text-h2 text-white">{lead.name}</h2>
                <p className="mt-2 font-semibold text-white/70">
                  {lead.qualifications.join(", ")} · {lead.role}
                </p>
                <ul className="mt-8 grid gap-6 md:grid-cols-3">
                  {lead.brings.map((b) => (
                    <li key={b.title} className="border-t border-white/15 pt-5">
                      <span className="block font-bold">{b.title}</span>
                      <span className="mt-1.5 block text-sm text-white/65">{b.body}</span>
                    </li>
                  ))}
                </ul>
                <Link href={`/doctors/${lead.slug}`} className="btn btn-outline-light mt-8">
                  View full profile <ArrowUpRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="py-20 lg:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div data-reveal>
            <p className="eyebrow">When to see us</p>
            <h2 className="mt-5 text-h2">Conditions we treat</h2>
            <ul className="mt-8 space-y-3">
              {d.conditions.map((c) => (
                <li key={c} className="flex items-start gap-3 border-b border-line pb-3 font-semibold text-ink/85">
                  <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-mint" aria-hidden /> {c}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div data-reveal>
              <p className="eyebrow">Procedures</p>
              <h2 className="mt-5 text-h2">Treatments & surgeries</h2>
            </div>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {d.procedures.map((p, i) => (
                <li key={p.name} data-reveal style={{ "--d": `${(i % 2) * 80}ms` } as React.CSSProperties} className="card p-6">
                  <span className="font-serif text-sm text-brand">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 font-serif text-xl">{p.name}</h3>
                  <p className="mt-2 text-sm text-muted">{p.blurb}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Appointment defaultDept={d.slug} defaultDoctor={d.lead} />

      <section className="pb-24">
        <div className="wrap">
          <h2 className="font-sans text-xs font-bold tracking-[0.2em] text-muted uppercase">Other specialities</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => {
              const OIcon = deptIcon[o.icon];
              return (
                <li key={o.slug}>
                  <Link href={`/departments/${o.slug}`} className="group flex items-center gap-4 rounded-2xl bg-paper p-5 transition-colors hover:bg-sky">
                    <OIcon className="h-5 w-5 text-brand" aria-hidden />
                    <span className="font-bold">{o.name}</span>
                    <ArrowRight className="ml-auto h-4 w-4 text-brand transition-transform group-hover:translate-x-1" aria-hidden />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}

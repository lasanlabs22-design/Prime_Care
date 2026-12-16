import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarCheck, CircleCheck, GraduationCap, MessageCircle, Phone } from "lucide-react";
import { Appointment } from "@/components/sections/Appointment";
import { DoctorPortrait } from "@/components/ui/DoctorPortrait";
import { PageBanner } from "@/components/ui/PageBanner";
import { Gem } from "@/components/ui/Gem";
import { delay, deptIcon, deptTone } from "@/components/ui/icons";
import { departments, getDepartment, treatmentId } from "@/content/departments";
import { getDoctor } from "@/content/doctors";
import { site, whatsappLink } from "@/content/site";
import { shareMeta } from "@/lib/share";

export function generateStaticParams() {
  return departments.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/departments/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = getDepartment(slug);
  if (!d) return {};
  const description = `${d.summary} ${d.procedures.map((p) => p.name).slice(0, 6).join(", ")} at Prime Care Hospital, Tirupati.`;
  return {
    title: `${d.name} in Tirupati`,
    description,
    alternates: { canonical: `/departments/${d.slug}` },
    ...shareMeta(`${d.name} in Tirupati | Prime Care Hospital`, description, `/departments/${d.slug}`),
  };
}

export default async function DepartmentPage({ params }: PageProps<"/departments/[slug]">) {
  const { slug } = await params;
  const d = getDepartment(slug);
  if (!d) notFound();
  const lead = d.lead ? getDoctor(d.lead) : undefined;
  const Icon = deptIcon[d.icon];

  return (
    <>
      <PageBanner crumbs={[{ href: "/", label: "Home" }, { href: "/#specialities", label: "Specialities" }, { label: d.name }]} title={d.name} lead={d.summary}>
        <div className="flex flex-wrap gap-3">
          <a href="#book" className="btn btn-primary">
            <CalendarCheck className="h-4 w-4" aria-hidden /> Book Appointment
          </a>
          <a href={site.phoneHref} className="btn btn-outline">
            <Phone className="h-4 w-4" aria-hidden /> Call Now
          </a>
        </div>
      </PageBanner>

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_22rem]">
          <div>
            <div data-reveal className="relative aspect-[16/8] overflow-hidden rounded-3xl">
              <Image src={d.image} alt={d.imageAlt} fill priority sizes="(min-width: 1024px) 60vw, 92vw" className="object-cover object-[50%_12%]" />
            </div>
            <div data-reveal className="mt-10">
              <p className="eyebrow">Overview</p>
              <h2 className="mt-3 text-h2">About the department</h2>
              <span className="title-bar" />
              <p className="mt-5 text-lead text-muted">{d.intro}</p>
            </div>

            <div data-reveal className="mt-12">
              <h2 className="text-h2">Conditions we treat</h2>
              <span className="title-bar" />
              <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {d.conditions.map((c) => (
                  <li key={c} className="card flex items-start gap-3 p-4 text-sm font-medium">
                    <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden /> {c}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-12">
              <div data-reveal>
                <h2 className="text-h2">Treatments &amp; surgeries</h2>
                <span className="title-bar" />
              </div>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {d.procedures.map((p, i) => (
                  <li key={p.name} id={treatmentId(p.name)} data-reveal style={delay((i % 2) * 80)} className="card card-hover flex scroll-mt-12 gap-4 p-5 target:border-plum-400 target:shadow-[0_0_0_4px_rgb(169_91_177/0.16)]">
                    <Gem icon={Icon} tone={deptTone[d.slug]} size="sm" />
                    <span>
                      <span className="block font-head font-semibold">{p.name}</span>
                      <span className="mt-1 block text-sm text-muted">{p.blurb}</span>
                      <a
                        href={whatsappLink(`Hello Prime Care, I would like to know more about ${p.name}.`)}
                        target="_blank"
                        rel="noopener"
                        className="mt-2 inline-flex items-center gap-1.5 font-head text-sm font-semibold text-brand"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden /> Enquire
                      </a>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            {lead ? (
              <div data-reveal className="card overflow-hidden">
                <DoctorPortrait doctor={lead} className="aspect-[4/3]" />
                <div className="p-6">
                  <p className="text-xs font-semibold tracking-wide text-accent uppercase">Lead consultant</p>
                  <h3 className="mt-1 font-head text-xl font-semibold">{lead.name}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                    <GraduationCap className="h-4 w-4 text-accent" aria-hidden /> {lead.qualifications.join(", ")}
                  </p>
                  <Link href={`/doctors/${lead.slug}`} className="btn btn-outline mt-5 w-full">
                    View profile <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </div>
            ) : null}

            <div data-reveal className="card p-6">
              <h3 className="font-head text-lg font-semibold">All specialities</h3>
              <ul className="mt-4 space-y-1">
                {departments.map((o) => {
                  const OIcon = deptIcon[o.icon];
                  const on = o.slug === d.slug;
                  return (
                    <li key={o.slug}>
                      <Link
                        href={`/departments/${o.slug}`}
                        aria-current={on ? "page" : undefined}
                        className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${on ? "bg-brand text-white" : "text-ink/80 hover:bg-lilac hover:text-brand"}`}
                      >
                        <OIcon weight="duotone" className="h-5 w-5" aria-hidden /> {o.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div data-reveal className="rounded-[1.25rem] bg-accent p-6 text-white">
              <h3 className="font-head text-lg font-semibold !text-white">Need help choosing?</h3>
              <p className="mt-2 text-sm text-white/85">Call our front desk and we will guide you to the right consultant.</p>
              <a href={site.phoneHref} className="btn btn-white mt-5 w-full">
                <Phone className="h-4 w-4" aria-hidden /> {site.phone}
              </a>
            </div>
          </aside>
        </div>
      </section>

      <Appointment defaultDept={d.slug} defaultDoctor={d.lead} />
    </>
  );
}

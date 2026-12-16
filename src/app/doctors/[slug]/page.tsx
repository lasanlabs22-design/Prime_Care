import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, CalendarCheck, CircleCheck, GraduationCap, MessageCircle, Phone, Stethoscope } from "lucide-react";
import { Appointment } from "@/components/sections/Appointment";
import { DoctorPortrait } from "@/components/ui/DoctorPortrait";
import { PageBanner } from "@/components/ui/PageBanner";
import { delay } from "@/components/ui/icons";
import { getDepartment } from "@/content/departments";
import { doctors, getDoctor } from "@/content/doctors";
import { site, whatsappLink } from "@/content/site";
import { shareMeta } from "@/lib/share";

export function generateStaticParams() {
  return doctors.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/doctors/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = getDoctor(slug);
  if (!d) return {};
  const description = `${d.name} (${d.qualifications.join(", ")}), ${d.role} at ${site.name}, Tirupati. ${d.intro}`;
  return {
    title: `${d.name}, ${d.qualifications.join(", ")} | ${d.role}`,
    description,
    alternates: { canonical: `/doctors/${d.slug}` },
    ...shareMeta(`${d.name}, ${d.role} | ${site.name}, Tirupati`, description, `/doctors/${d.slug}`),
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
      <PageBanner crumbs={[{ href: "/", label: "Home" }, { href: "/#doctors", label: "Our Doctors" }, { label: d.name }]} title={d.name} lead={d.role} />

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[22rem_1fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div data-reveal className="card overflow-hidden">
              <DoctorPortrait doctor={d} priority className="aspect-[4/5]" />
              <div className="p-6">
                <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-accent uppercase">
                  <BadgeCheck className="h-4 w-4" aria-hidden /> Consultant
                </p>
                <h2 className="mt-1 font-head text-xl font-semibold">{d.name}</h2>
                <ul className="mt-3 space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-accent" aria-hidden /> {d.qualifications.join(", ")}
                  </li>
                  {dept ? (
                    <li className="flex items-center gap-2">
                      <Stethoscope className="h-4 w-4 text-accent" aria-hidden />
                      <Link href={`/departments/${dept.slug}`} className="hover:text-brand">
                        {dept.name}
                      </Link>
                    </li>
                  ) : null}
                </ul>
                <div className="mt-6 grid gap-2">
                  <a href="#book" className="btn btn-primary">
                    <CalendarCheck className="h-4 w-4" aria-hidden /> Book Appointment
                  </a>
                  <div className="grid grid-cols-2 gap-2">
                    <a href={site.phoneHref} className="btn btn-outline">
                      <Phone className="h-4 w-4" aria-hidden /> Call
                    </a>
                    <a href={whatsappLink(`Hello Prime Care, I would like an appointment with ${d.name}.`)} target="_blank" rel="noopener" className="btn btn-outline">
                      <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          <div>
            <div data-reveal>
              <p className="eyebrow">About the doctor</p>
              <h2 className="mt-3 text-h2">Meet {d.shortName}</h2>
              <span className="title-bar" />
              {d.about.map((p) => (
                <p key={p.slice(0, 24)} className="mt-5 text-lead text-muted">
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-12">
              <div data-reveal>
                <h2 className="text-h2">What {d.shortName} brings</h2>
                <span className="title-bar" />
              </div>
              <ul className="mt-6 grid gap-5 md:grid-cols-3">
                {d.brings.map((b, i) => (
                  <li key={b.title} data-reveal style={delay(i * 100)} className="card card-hover border-t-4 !border-t-brand p-6">
                    <span className="font-head text-3xl font-bold text-accent">0{i + 1}</span>
                    <h3 className="mt-3 font-head text-base font-semibold">{b.title}</h3>
                    <p className="mt-2 text-sm text-muted">{b.body}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div data-reveal className="mt-12">
              <h2 className="text-h2">Areas of expertise</h2>
              <span className="title-bar" />
              <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {d.focus.map((f) => (
                  <li key={f} className="card flex items-center gap-3 p-4 text-sm font-medium">
                    <CircleCheck className="h-5 w-5 shrink-0 text-accent" aria-hidden /> {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Appointment defaultDept={d.department} defaultDoctor={d.slug} />
    </>
  );
}

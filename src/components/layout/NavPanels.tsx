"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CalendarCheck, ChevronRight } from "lucide-react";
import { BedIcon, CalendarCheckIcon, HandHeartIcon, HandshakeIcon, MapPinIcon, QuestionIcon, ShieldCheckIcon, SparkleIcon, StethoscopeIcon, UsersThreeIcon, type Icon } from "@/components/ui/phosphor";
import { WhatsAppIcon } from "@/components/ui/SocialLinks";
import { deptGround } from "@/components/ui/icons";
import { departmentArt, departments, treatmentHref, type Department } from "@/content/departments";
import { doctorCutout, doctors, doctorsFor } from "@/content/doctors";
import { whatsappLink } from "@/content/site";

export type NavItem = { href: string; label: string; icon: Icon };

export const patientLinks: NavItem[] = [
  { href: "/contact#book", label: "Book an Appointment", icon: CalendarCheckIcon },
  { href: "/#second-opinion", label: "Second Opinion", icon: StethoscopeIcon },
  { href: "/#insurance", label: "Insurance Help", icon: ShieldCheckIcon },
  { href: "/#care", label: "Your Stay With Us", icon: BedIcon },
  { href: "/#faq", label: "Common Questions", icon: QuestionIcon },
];

export const aboutLinks: NavItem[] = [
  { href: "/#promises", label: "Our Promises", icon: HandshakeIcon },
  { href: "/#family", label: "Who We Care For", icon: HandHeartIcon },
  { href: "/#work", label: "Signature Treatments", icon: SparkleIcon },
  { href: "/#doctors", label: "Our Doctors", icon: UsersThreeIcon },
  { href: "/contact", label: "Contact & Location", icon: MapPinIcon },
];

/** Who a patient is looking for in each department. */
const roles: Record<string, string> = {
  "obstetrics-gynaecology": "Gynaecologist & Obstetrician",
  "general-surgery": "General & Laparoscopic Surgeon",
  "varicose-veins": "Varicose Vein Surgeon",
  orthopaedics: "Orthopaedic Specialist",
  urology: "Urologist & Andrologist",
};

/** Department artwork on its own colour, as a small square. */
export function Thumb({ slug }: { slug: string }) {
  return (
    <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-xl" style={{ background: deptGround[slug] }} aria-hidden>
      <Image src={departmentArt(slug)} alt="" width={900} height={900} sizes="48px" className="h-8 w-8 object-contain drop-shadow-[0_2px_3px_rgb(0_0_0/0.25)]" />
    </span>
  );
}

/** Round chevron that fills in when its row is pointed at. */
export function Go({ on = false }: { on?: boolean }) {
  return (
    <span
      className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-colors ${on ? "border-plum bg-plum text-white" : "border-line text-muted group-hover/row:border-plum group-hover/row:bg-plum group-hover/row:text-white"}`}
      aria-hidden
    >
      <ChevronRight className="h-3.5 w-3.5" />
    </span>
  );
}

/** Left column of the wide menus. Pointing at a speciality changes what is on the right. */
function SpecialityList({ active, onPick, label }: { active: string; onPick: (slug: string) => void; label: (d: Department) => string }) {
  return (
    <ul className="grid content-start gap-2">
      {departments.map((d) => {
        const on = d.slug === active;
        return (
          <li key={d.slug}>
            <button
              type="button"
              aria-pressed={on}
              onMouseEnter={() => onPick(d.slug)}
              onFocus={() => onPick(d.slug)}
              onClick={() => onPick(d.slug)}
              className={`group/row flex w-full items-center gap-3 rounded-2xl border p-2 pr-3 text-left transition-colors ${on ? "border-plum-200 bg-plum-100" : "border-line bg-white"}`}
            >
              <Thumb slug={d.slug} />
              <span className={`min-w-0 flex-1 text-[0.86rem] leading-tight font-semibold ${on ? "text-plum-600" : "text-ink"}`}>{label(d)}</span>
              <Go on={on} />
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function PaneHead({ title, href, cta, onGo }: { title: string; href: string; cta: string; onGo: () => void }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <p className="flex items-center gap-2 text-[0.88rem] font-bold text-ink">
        <span className="h-1.5 w-1.5 rounded-full bg-plum" aria-hidden /> {title}
      </p>
      <Link href={href} onClick={onGo} className="inline-flex min-h-7 items-center gap-1.5 text-[0.82rem] font-bold text-plum hover:text-plum-600">
        {cta} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
      </Link>
    </div>
  );
}

const split = "grid grid-cols-[17.5rem_minmax(0,1fr)] gap-6";

export function DoctorsPanel({ onGo }: { onGo: () => void }) {
  const [dept, setDept] = useState("");
  const shown = dept ? doctorsFor(dept) : doctors;
  const name = departments.find((d) => d.slug === dept)?.name;
  return (
    <div className={split}>
      <SpecialityList active={dept} onPick={setDept} label={(d) => roles[d.slug]} />
      <div className="min-h-[24rem]">
        <PaneHead title={name ?? "Our consultants"} href="/#doctors" cta="All doctors" onGo={onGo} />
        <ul className="mt-3 grid grid-cols-2 gap-3">
          {shown.map((d) => (
            <li key={d.slug} className="rounded-2xl border border-line p-3.5">
              <div className="flex gap-3.5">
                <span className="relative h-[5.75rem] w-[5.25rem] shrink-0 overflow-hidden rounded-xl bg-[linear-gradient(160deg,#f8e9f3,#ecdcf1)]">
                  <Image src={doctorCutout(d.slug)} alt="" width={1000} height={1136} sizes="120px" className="absolute bottom-0 left-1/2 h-[97%] w-auto max-w-none -translate-x-1/2" />
                </span>
                <div className="min-w-0 pt-0.5">
                  <p className="font-head text-[0.98rem] leading-tight font-bold text-ink">{d.name}</p>
                  <p className="mt-1 text-[0.76rem] leading-snug font-semibold text-plum">{d.role}</p>
                  <p className="mt-1.5 text-[0.74rem] font-semibold text-muted">{d.qualifications.join(", ")}</p>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <a
                  href={whatsappLink(`Hello Prime Care, I would like an appointment with ${d.name}.`)}
                  target="_blank"
                  rel="noopener"
                  onClick={onGo}
                  aria-label={`Book a visit with ${d.name}`}
                  className="btn btn-primary !min-h-10 !px-2 !text-[0.78rem]"
                >
                  <CalendarCheck className="h-3.5 w-3.5" aria-hidden /> Book Visit
                </a>
                <Link href={`/doctors/${d.slug}`} onClick={onGo} aria-label={`View the profile of ${d.name}`} className="btn btn-outline !min-h-10 !px-2 !text-[0.78rem]">
                  View Profile
                </Link>
              </div>
            </li>
          ))}
          <li className="flex flex-col justify-center rounded-2xl bg-plum-100 p-5">
            <p className="font-head text-[0.98rem] font-bold text-ink">{shown.length ? "Not sure who to see?" : "Orthopaedic consultations are available"}</p>
            <p className="mt-1 text-[0.82rem] leading-snug text-muted">
              {shown.length ? "Tell our front desk the problem and we will guide you." : "Message us for the consultant's timings."}
            </p>
            <a
              href={whatsappLink("Hello Prime Care, please help me choose the right doctor.")}
              target="_blank"
              rel="noopener"
              onClick={onGo}
              className="mt-3 inline-flex items-center gap-2 text-[0.84rem] font-bold text-plum hover:text-plum-600"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#1faa53]" /> Ask on WhatsApp
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}

export function TreatmentsPanel({ onGo }: { onGo: () => void }) {
  const [slug, setSlug] = useState(departments[0].slug);
  const dept = departments.find((d) => d.slug === slug)!;
  return (
    <div className={split}>
      <SpecialityList active={slug} onPick={setSlug} label={(d) => d.name} />
      <div className="flex min-h-[21.5rem] flex-col">
        <PaneHead title={dept.name} href={`/departments/${dept.slug}`} cta="View department" onGo={onGo} />
        <ul className="mt-3 grid grid-cols-2 content-start gap-2">
          {dept.procedures.map((p) => (
            <li key={p.name}>
              {/* A plain link, so the browser marks the treatment as :target and it lights up on arrival. */}
              <a
                href={treatmentHref(dept.slug, p.name)}
                onClick={onGo}
                className="group/row flex min-h-11 items-center justify-between gap-3 rounded-full border border-line py-1.5 pr-2.5 pl-4 text-[0.84rem] leading-tight font-semibold text-ink transition-colors hover:border-plum-200 hover:bg-lilac hover:text-plum-600"
              >
                {p.name} <Go />
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-auto pt-4 text-[0.82rem] text-muted">{dept.summary}</p>
      </div>
    </div>
  );
}

export function IconLinks({ items, onGo }: { items: NavItem[]; onGo: () => void }) {
  return (
    <ul className="grid gap-0.5">
      {items.map((n) => (
        <li key={n.label}>
          <Link href={n.href} onClick={onGo} className="group/row flex min-h-11 items-center gap-3 rounded-xl px-2 text-[0.9rem] font-semibold text-ink/85 transition-colors hover:bg-lilac hover:text-plum-600">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[28%] bg-plum-100 text-plum transition-colors group-hover/row:text-plum-600">
              <n.icon weight="duotone" className="h-5 w-5" aria-hidden />
            </span>
            {n.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

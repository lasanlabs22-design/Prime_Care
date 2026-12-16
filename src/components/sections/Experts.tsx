"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CalendarCheck, ChevronRight, Phone, Search } from "lucide-react";
import { departments } from "@/content/departments";
import { doctorCutout, doctors, doctorsFor } from "@/content/doctors";
import { site, whatsappLink } from "@/content/site";

export function Experts() {
  const [q, setQ] = useState("");
  const [dept, setDept] = useState("");
  const words = q.toLowerCase().replace(/\bdr\b\.?/g, "").split(/\s+/).filter(Boolean);

  const shown = (dept ? doctorsFor(dept) : doctors)
    .map((d) => {
      const own = `${d.name} ${d.role} ${d.speciality} ${d.qualifications.join(" ")}`.toLowerCase();
      const treats = [...d.focus, ...departments.filter((x) => x.lead === d.slug).flatMap((x) => [...x.conditions, ...x.procedures.map((p) => p.name)])];
      const hits = words.length ? [...new Set(treats.filter((t) => words.every((w) => t.toLowerCase().includes(w.length > 4 ? w.replace(/s$/, "") : w))))] : [];
      return { d, hits, ok: !words.length || hits.length > 0 || words.every((w) => own.includes(w)) };
    })
    .filter((x) => x.ok);

  const tab = (on: boolean) =>
    `inline-flex min-h-10 shrink-0 items-center gap-1 rounded-full px-4 text-[0.92rem] transition-colors ${on ? "bg-plum font-semibold text-white" : "border border-plum-200 bg-white text-plum-600 hover:bg-plum-100"}`;

  return (
    <div>
      <div className="relative mx-auto mt-8 max-w-[45rem]">
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a doctor by name or problem" aria-label="Find a doctor by name or problem" className="search-field" />
        <Search className="pointer-events-none absolute top-3.5 right-5 h-5 w-5 text-plum" aria-hidden />
      </div>

      <div className="no-bar -mx-[var(--gutter)] mt-5 flex gap-2 overflow-x-auto px-[var(--gutter)] lg:justify-center" role="group" aria-label="Filter by speciality">
        <button type="button" aria-pressed={!dept} onClick={() => setDept("")} className={tab(!dept)}>
          All doctors
        </button>
        {departments.map((d) => (
          <button key={d.slug} type="button" aria-pressed={dept === d.slug} onClick={() => setDept(d.slug)} className={tab(dept === d.slug)}>
            {d.short} <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          </button>
        ))}
      </div>

      <ul className={`mt-7 grid gap-4 ${shown.length > 1 ? "lg:grid-cols-3" : "mx-auto max-w-lg"} ${shown.length === 2 ? "lg:!grid-cols-2" : ""}`} aria-live="polite">
        {shown.map(({ d, hits }) => (
          <li key={d.slug} className="flex flex-col rounded-[1.25rem] bg-white p-5 shadow-[0_2px_10px_rgb(107_42_113/0.06)] [animation:fadeUp_.45s_var(--ease-out)]">
            <div className="flex gap-4">
              <div className="relative h-32 w-[7.25rem] shrink-0 overflow-hidden rounded-2xl bg-[linear-gradient(160deg,#f8e9f3,#ecdcf1)]">
                <Image src={doctorCutout(d.slug)} alt={`Portrait of ${d.name}`} width={1000} height={1136} sizes="160px" className="absolute bottom-0 left-1/2 h-[97%] w-auto max-w-none -translate-x-1/2" />
              </div>
              <div className="min-w-0">
                <h3 className="text-[1.08rem] leading-tight font-bold">{d.name}</h3>
                <p className="mt-1.5 text-[0.8rem] leading-snug font-semibold text-plum">{d.role}</p>
                <p className="mt-1.5 text-[0.78rem] font-semibold text-muted">{d.qualifications.join(", ")}</p>
              </div>
            </div>
            <ul className="mt-4 mb-4 flex flex-wrap gap-1.5">
              {(hits.length ? hits : d.focus).slice(0, 3).map((f) => (
                <li key={f} className="rounded-full border border-plum-200 bg-lilac px-2.5 py-1 text-[0.74rem] font-medium text-plum-600">
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-auto grid grid-cols-2 gap-2 border-t border-line pt-4">
              <a href={whatsappLink(`Hello Prime Care, I would like an appointment with ${d.name}.`)} target="_blank" rel="noopener" aria-label={`Book an appointment with ${d.name}`} className="btn btn-primary !min-h-11 !px-2 !text-[0.84rem]">
                <CalendarCheck className="h-4 w-4" aria-hidden /> Book Visit
              </a>
              <Link href={`/doctors/${d.slug}`} aria-label={`View the profile of ${d.name}`} className="btn btn-outline !min-h-11 !px-2 !text-[0.84rem]">
                View Profile <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </li>
        ))}
        {shown.length === 0 ? (
          <li className="rounded-[1.25rem] bg-white p-7 text-center shadow-[0_2px_10px_rgb(107_42_113/0.06)]">
            <p className="font-head text-lg font-bold">{dept === "orthopaedics" && !q ? "Orthopaedic consultations are available" : "We will find the right doctor for you"}</p>
            <p className="mt-2 text-sm text-muted">
              {dept === "orthopaedics" && !q ? "Call the hospital for the consultant's timings." : "No profile matches that search. Call our front desk and we will guide you."}
            </p>
            <a href={site.phoneHref} className="btn btn-primary mt-5">
              <Phone className="h-4 w-4" aria-hidden /> {site.phone}
            </a>
          </li>
        ) : null}
      </ul>
    </div>
  );
}

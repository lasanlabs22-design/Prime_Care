"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { deptIcon } from "@/components/ui/icons";
import { departments } from "@/content/departments";
import { doctors } from "@/content/doctors";
import { whatsappLink } from "@/content/site";

/** Tabbed grid of every treatment and surgery, grouped by department. */
export function SurgeryExplorer() {
  const [active, setActive] = useState(0);
  const base = useId();
  const dept = departments[active];
  const lead = doctors.find((d) => d.slug === dept.lead);
  const Icon = deptIcon[dept.icon];

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : -1) + departments.length) % departments.length;
    setActive(next);
    document.getElementById(`${base}-tab-${next}`)?.focus();
  };

  return (
    <section id="surgeries" className="section bg-lilac">
      <div className="wrap">
        <div className="mx-auto max-w-3xl text-center" data-reveal>
          <p className="eyebrow">Treatments &amp; Surgeries</p>
          <h2 className="mt-3 text-h2">Find the right treatment</h2>
          <span className="title-bar mx-auto" />
          <p className="mt-5 text-lead text-muted">Browse procedures by speciality, or message us your symptoms and we will guide you to the right consultant.</p>
        </div>

        <div role="tablist" aria-label="Specialities" onKeyDown={onKey} className="mt-10 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] lg:justify-center">
          {departments.map((d, i) => {
            const TabIcon = deptIcon[d.icon];
            const on = i === active;
            return (
              <button
                key={d.slug}
                id={`${base}-tab-${i}`}
                role="tab"
                type="button"
                aria-selected={on}
                aria-controls={`${base}-panel`}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                className={`flex shrink-0 items-center gap-2 rounded-xl px-5 py-3 font-head text-sm font-semibold transition-all ${
                  on ? "bg-brand text-white shadow-[0_10px_24px_-12px_rgb(80_28_84/0.7)]" : "bg-white text-ink/75 ring-1 ring-line hover:text-brand"
                }`}
              >
                <TabIcon className="h-4 w-4" aria-hidden /> {d.short}
              </button>
            );
          })}
        </div>

        <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${active}`} className="mt-8">
          <div key={`h${active}`} className="card mb-6 flex flex-col gap-5 p-6 [animation:fadeUp_.5s_var(--ease-out)] md:flex-row md:items-center">
            <span className="icon-badge shrink-0">
              <Icon className="h-6 w-6" aria-hidden />
            </span>
            <div className="flex-1">
              <h3 className="text-h3">{dept.name}</h3>
              <p className="mt-1 text-sm text-muted">{dept.summary}</p>
            </div>
            {lead ? (
              <Link href={`/doctors/${lead.slug}`} className="flex items-center gap-3 rounded-xl bg-lilac px-4 py-3 hover:bg-mintsoft">
                <span className="leading-tight">
                  <span className="block text-xs text-muted">Lead consultant</span>
                  <span className="block font-head text-sm font-semibold text-brand">{lead.name}</span>
                </span>
              </Link>
            ) : null}
            <Link href={`/departments/${dept.slug}`} className="btn btn-outline">
              View department <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>

          <ul key={`p${active}`} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {dept.procedures.map((p, i) => (
              <li key={p.name} style={{ animationDelay: `${i * 40}ms` }} className="card card-hover group flex flex-col p-5 [animation:fadeUp_.6s_var(--ease-out)_both]">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-mintsoft text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h4 className="mt-4 font-head text-base font-semibold">{p.name}</h4>
                <p className="mt-1.5 text-sm text-muted">{p.blurb}</p>
                <a
                  href={whatsappLink(`Hello Prime Care, I would like to know more about ${p.name}.`)}
                  target="_blank"
                  rel="noopener"
                  className="mt-auto inline-flex items-center gap-2 pt-4 font-head text-sm font-semibold text-brand"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden /> Enquire now
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

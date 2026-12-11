"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { deptIcon } from "@/components/ui/icons";
import { departments } from "@/content/departments";
import { doctors } from "@/content/doctors";
import { whatsappLink } from "@/content/site";

/** Tabbed explorer of every treatment and surgery, grouped by department. */
export function SurgeryExplorer() {
  const [active, setActive] = useState(0);
  const base = useId();
  const dept = departments[active];
  const lead = doctors.find((d) => d.slug === dept.lead);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : -1) + departments.length) % departments.length;
    setActive(next);
    document.getElementById(`${base}-tab-${next}`)?.focus();
  };

  return (
    <section id="surgeries" className="bg-paper py-24 lg:py-36">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end" data-reveal>
          <div>
            <p className="eyebrow">Treatments & surgeries</p>
            <h2 className="mt-5 text-h2">
              What we treat, <em className="text-brand">and how.</em>
            </h2>
          </div>
          <p className="text-lead text-muted lg:pb-2">
            Browse procedures by speciality. Not sure what you need? Message us your symptoms and we will guide you to the right
            consultant.
          </p>
        </div>

        <div role="tablist" aria-label="Specialities" className="mt-12 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]" onKeyDown={onKey}>
          {departments.map((d, i) => {
            const Icon = deptIcon[d.icon];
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
                className={`flex shrink-0 items-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-all duration-300 ${
                  on ? "bg-brand text-white shadow-[0_10px_30px_-12px_rgb(10_91_211/0.7)]" : "bg-white text-ink/75 ring-1 ring-line hover:text-brand"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden /> {d.short}
              </button>
            );
          })}
        </div>

        <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${active}`} className="mt-8 grid gap-6 lg:grid-cols-[22rem_1fr]">
          <aside key={`a${active}`} className="card flex flex-col p-8 [animation:fadeUp_.6s_var(--ease-out)]">
            <h3 className="text-h3">{dept.name}</h3>
            <p className="mt-4 text-sm text-muted">{dept.intro}</p>
            {lead ? (
              <Link href={`/doctors/${lead.slug}`} className="mt-6 flex items-center gap-3 rounded-2xl bg-sky p-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand font-serif text-white">{lead.initials}</span>
                <span className="leading-tight">
                  <span className="block text-sm font-bold">{lead.name}</span>
                  <span className="block text-xs text-muted">{lead.qualifications.join(", ")}</span>
                </span>
              </Link>
            ) : null}
            <p className="mt-6 text-xs font-bold tracking-[0.18em] text-muted uppercase">Common concerns</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {dept.conditions.slice(0, 6).map((c) => (
                <li key={c} className="rounded-full bg-paper px-3 py-1 text-xs font-semibold text-ink/75">
                  {c}
                </li>
              ))}
            </ul>
            <Link href={`/departments/${dept.slug}`} className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-bold text-brand">
              Explore {dept.short.toLowerCase()} <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </aside>

          <ul key={`p${active}`} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {dept.procedures.map((p, i) => (
              <li
                key={p.name}
                style={{ animationDelay: `${i * 45}ms` }}
                className="group card flex flex-col p-6 [animation:fadeUp_.7s_var(--ease-out)_both] transition-shadow hover:shadow-[0_0_0_1px_var(--brand),0_30px_60px_-40px_rgb(10_91_211/0.5)]"
              >
                <span className="font-serif text-sm text-brand">{String(i + 1).padStart(2, "0")}</span>
                <h4 className="mt-3 font-serif text-xl leading-snug">{p.name}</h4>
                <p className="mt-2 text-sm text-muted">{p.blurb}</p>
                <a
                  href={whatsappLink(`Hello Prime Care, I would like to know more about ${p.name}.`)}
                  target="_blank"
                  rel="noopener"
                  className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-ink/70 transition-colors group-hover:text-brand"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden /> Ask about this
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

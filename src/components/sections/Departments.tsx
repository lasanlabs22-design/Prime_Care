"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { ArrowUpRight, ChevronDown, Search, X } from "lucide-react";
import { deptGround } from "@/components/ui/icons";
import { departmentArt, departments } from "@/content/departments";

const spans = ["lg:col-span-3 max-sm:col-span-2", "lg:col-span-3 max-sm:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2 max-lg:col-span-2"];
const popular = ["Pregnancy", "Piles", "Hernia", "Kidney stones", "PCOS", "Varicose veins"];

/** Where each illustration sits in its tile; long shapes run off the edge on purpose. */
const artFrame: Record<string, string> = {
  "obstetrics-gynaecology": "top-1/2 right-3 h-[78%] -translate-y-1/2 sm:right-4 lg:h-[80%] xl:right-8 xl:h-[90%]",
  "general-surgery": "top-1/2 right-3 h-[84%] -translate-y-1/2 lg:right-9 lg:h-[92%]",
  "varicose-veins": "-top-[14%] -right-[4.2rem] h-[165%] sm:-right-10 sm:h-[185%] lg:-right-8 lg:h-[190%]",
  orthopaedics: "top-1/2 -right-11 h-[130%] -translate-y-[46%] sm:-right-2 lg:right-4 lg:h-[150%]",
  urology: "top-1/2 right-5 h-[90%] -translate-y-1/2 lg:right-4 lg:h-[92%]",
};

/** Word-by-word match, so "kidney stones" finds "Kidney & ureteric stones". */
const matches = (text: string, q: string) => {
  const t = text.toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((w) => t.includes(w.length > 4 ? w.replace(/s$/, "") : w));
};

export function Departments() {
  const [q, setQ] = useState("");
  const [all, setAll] = useState(false);
  const listId = useId();
  const query = q.trim();

  const results = query
    ? departments
        .map((d) => {
          const items = [...d.procedures.map((p) => p.name), ...d.conditions].filter((n) => matches(n, query));
          return { d, items, hit: items.length > 0 || matches(`${d.name} ${d.short}`, query) };
        })
        .filter((r) => r.hit)
    : [];

  return (
    <div>
      <div className="mx-auto max-w-[45rem]">
        <div className="relative">
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search a treatment or problem"
            aria-label="Search a treatment or problem"
            className="search-field"
          />
          {query ? (
            <button type="button" onClick={() => setQ("")} aria-label="Clear search" className="absolute top-1 right-2 grid h-10 w-10 place-items-center rounded-full text-plum hover:bg-plum-100">
              <X className="h-[1.15rem] w-[1.15rem]" aria-hidden />
            </button>
          ) : (
            <Search className="pointer-events-none absolute top-3.5 right-5 h-5 w-5 text-plum" aria-hidden />
          )}
        </div>
        <div className="no-bar mt-3 flex items-center gap-2 overflow-x-auto sm:justify-center">
          <span className="shrink-0 text-[0.8rem] text-muted">Often searched:</span>
          {popular.map((p) => (
            <button key={p} type="button" onClick={() => setQ(p)} className="shrink-0 rounded-full border border-line px-3 py-1.5 text-[0.8rem] font-medium text-plum-600 transition-colors hover:border-plum-200 hover:bg-plum-100">
              {p}
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" role="status">
        {query ? `${results.length} departments match ${query}` : ""}
      </p>

      {query ? (
        <div className="mx-auto mt-7 max-w-[45rem] space-y-3">
          {results.map(({ d, items }) => (
            <Link key={d.slug} href={`/departments/${d.slug}`} className="card card-hover flex items-start gap-4 p-5">
              <span className="mt-1 h-10 w-1.5 shrink-0 rounded-full" style={{ background: deptGround[d.slug] }} aria-hidden />
              <span className="min-w-0 flex-1">
                <span className="block font-head font-bold">{d.name}</span>
                <span className="mt-1 block text-sm text-muted">{items.length ? items.slice(0, 5).join(" · ") : d.summary}</span>
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-plum" aria-hidden />
            </Link>
          ))}
          {results.length === 0 ? (
            <p className="rounded-2xl bg-lilac px-6 py-8 text-center text-sm text-muted">
              Nothing matches &ldquo;{query}&rdquo;. Try another word, or <Link href="/contact" className="font-semibold text-plum underline">ask our front desk</Link>.
            </p>
          ) : null}
        </div>
      ) : (
        <>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-6">
            {departments.map((d, i) => {
              return (
                <li key={d.slug} className={spans[i]}>
                  <Link
                    href={`/departments/${d.slug}`}
                    className="group relative isolate flex h-36 flex-col justify-between overflow-hidden rounded-2xl p-5 text-white shadow-[0_6px_18px_-8px_rgb(54_16_59/0.5)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_30px_-12px_rgb(54_16_59/0.5)] lg:h-[10.5rem]"
                    style={{ background: deptGround[d.slug] }}
                  >
                    <span aria-hidden className="absolute top-1/2 right-0 -z-10 h-56 w-56 -translate-y-1/2 translate-x-[12%] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.38),transparent)]" />
                    <Image src={departmentArt(d.slug)} alt="" width={900} height={900} sizes="300px" className={`absolute -z-10 w-auto max-w-none drop-shadow-[0_10px_16px_rgb(0_0_0/0.28)] transition-transform duration-500 group-hover:scale-[1.05] ${artFrame[d.slug]}`} />
                    <span aria-hidden className="absolute -bottom-24 -left-10 -z-10 h-44 w-72 rotate-[-14deg] rounded-[50%] bg-white/10" />
                    <span className="max-w-[58%] lg:max-w-[50%] xl:max-w-[58%] font-head text-[1.02rem] leading-tight font-bold [text-shadow:0_1px_8px_rgb(0_0_0/0.28)] lg:text-[1.15rem]">{d.name}</span>
                    <span className="flex items-center gap-1.5 text-[0.78rem] font-semibold text-white/90 [text-shadow:0_1px_6px_rgb(0_0_0/0.3)]">
                      {d.procedures.length} treatments <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div id={listId} hidden={!all} className="mt-6">
            <div className="grid gap-x-8 gap-y-7 rounded-[1.25rem] bg-lilac p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-5">
              {departments.map((d) => (
                <div key={d.slug}>
                  <h3 className="text-[0.95rem] font-bold text-plum-600">{d.short}</h3>
                  <ul className="mt-3 space-y-1.5 text-sm text-muted">
                    {d.procedures.map((p) => (
                      <li key={p.name}>{p.name}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-5 text-center">
            <button type="button" aria-expanded={all} aria-controls={listId} onClick={() => setAll((v) => !v)} className="inline-flex min-h-11 items-center gap-2 font-semibold text-plum underline decoration-plum-200 underline-offset-4 hover:decoration-plum">
              {all ? "Show fewer" : "See every treatment"} <ChevronDown className={`h-4 w-4 transition-transform ${all ? "rotate-180" : ""}`} aria-hidden />
            </button>
          </div>
        </>
      )}
    </div>
  );
}

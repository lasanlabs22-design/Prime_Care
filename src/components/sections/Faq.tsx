"use client";

import { useState } from "react";
import { ChevronDown, Plus } from "lucide-react";
import { SectionHead } from "@/components/ui/SectionHead";
import { faqs } from "@/content/faqs";
import { site, whatsappLink } from "@/content/site";

const FIRST = 6;

export function Faq() {
  const [all, setAll] = useState(false);
  return (
    <section id="faq" className="section bg-lilac">
      <div className="wrap">
        <SectionHead eyebrow="Got Questions?" title="Frequently asked" accent="questions" />
        <div className="mx-auto mt-9 max-w-[47.5rem] space-y-3" data-reveal>
          {faqs.map((f, i) => (
            <details key={f.q} className="card group overflow-hidden !rounded-[1.1rem] transition-colors open:border-plum-200" hidden={!all && i >= FIRST}>
              <summary className="flex min-h-[3.75rem] cursor-pointer list-none items-center justify-between gap-6 px-5 py-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus className="h-5 w-5 shrink-0 text-plum transition-transform duration-300 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="px-5 pb-5 text-[0.95rem] leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
        {all ? null : (
          <div className="mt-5 text-center">
            <button type="button" onClick={() => setAll(true)} className="inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-semibold text-plum">
              Show more questions <ChevronDown className="h-4 w-4" aria-hidden />
            </button>
          </div>
        )}
        <p className="mt-4 text-center text-sm text-muted">
          Still have questions? Message us on WhatsApp at{" "}
          <a href={whatsappLink("Hello Prime Care, I have a question.")} target="_blank" rel="noopener" className="font-bold whitespace-nowrap text-plum">
            {site.phone}
          </a>
        </p>
      </div>
    </section>
  );
}

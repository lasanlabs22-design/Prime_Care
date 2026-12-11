import { Phone, Plus } from "lucide-react";
import { SectionHead } from "@/components/ui/SectionHead";
import { faqs } from "@/content/offers";
import { site } from "@/content/site";

export function Faq() {
  return (
    <section className="section bg-lilac">
      <div className="wrap max-w-4xl">
        <SectionHead eyebrow="FAQs" title="Frequently asked questions" />
        <div className="mt-12 space-y-3" data-reveal>
          {faqs.map((f, i) => (
            <details key={f.q} className="card group overflow-hidden" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 font-head text-base font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-mintsoft text-accent transition-all duration-300 group-open:rotate-45 group-open:bg-brand group-open:text-white">
                  <Plus className="h-4 w-4" aria-hidden />
                </span>
              </summary>
              <p className="border-t border-line px-6 py-5 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-muted">
          Still have a question?{" "}
          <a href={site.phoneHref} className="inline-flex items-center gap-1 font-semibold text-brand">
            <Phone className="h-3.5 w-3.5" aria-hidden /> Call {site.phone}
          </a>
        </p>
      </div>
    </section>
  );
}

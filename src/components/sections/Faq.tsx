import { Plus } from "lucide-react";
import { faqs } from "@/content/offers";

export function Faq() {
  return (
    <section className="py-24 lg:py-32">
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div data-reveal>
          <p className="eyebrow">Questions</p>
          <h2 className="mt-5 text-h2">
            Good to know <em className="text-brand">before you visit.</em>
          </h2>
        </div>
        <div className="divide-y divide-line border-y border-line" data-reveal>
          {faqs.map((f) => (
            <details key={f.q} className="group py-2">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-serif text-xl text-ink [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sky text-brand transition-transform duration-300 group-open:rotate-45">
                  <Plus className="h-4 w-4" aria-hidden />
                </span>
              </summary>
              <p className="max-w-2xl pb-6 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

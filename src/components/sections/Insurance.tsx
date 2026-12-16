import Image from "next/image";
import { Icon3D } from "@/components/ui/Icon3D";
import { SectionHead } from "@/components/ui/SectionHead";
import { insurers } from "@/content/home";
import { whatsappLink } from "@/content/site";

export function Insurance() {
  return (
    <section id="insurance" className="section !pt-8">
      <div className="wrap">
        <SectionHead eyebrow="Insurance" title="Help with your" accent="insurance & claims" lead="From the first policy check to discharge, our front desk works through the paperwork with you." />
        {insurers.length ? (
          <ul className="mt-9 flex flex-wrap justify-center gap-3">
            {insurers.map((n) => (
              <li key={n.name} className="card grid h-16 w-36 place-items-center p-3">
                <Image src={n.logo} alt={n.name} width={120} height={48} className="max-h-10 w-auto object-contain" />
              </li>
            ))}
          </ul>
        ) : null}
        <div data-reveal className="card relative isolate mx-auto mt-8 flex max-w-[52rem] flex-col gap-5 overflow-hidden p-5 sm:flex-row sm:items-center sm:p-6">
          <span aria-hidden className="absolute inset-y-0 right-0 -z-10 w-2/3 bg-[radial-gradient(90%_140%_at_100%_100%,#f7d7df_0%,#f3e3f6_45%,transparent_75%)]" />
          <Icon3D name="shield" tone="plum" className="mt-1 h-[4.5rem] w-[4.5rem]" />
          <div className="flex-1">
            <p className="font-head text-[1.1rem] font-bold">
              Step-by-step <span className="text-plum">claim assistance</span>
            </p>
            <p className="mt-1 text-sm text-muted">Policy check, pre-authorisation and claim documents. Bring your insurance card and a photo ID.</p>
          </div>
          <a href={whatsappLink("Hello Prime Care, please help me check my health insurance cover.")} target="_blank" rel="noopener" className="btn btn-primary shrink-0">
            Check my cover
          </a>
        </div>
      </div>
    </section>
  );
}

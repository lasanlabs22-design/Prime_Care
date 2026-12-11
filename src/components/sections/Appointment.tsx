import { Clock, MessageCircle, Phone } from "lucide-react";
import { Mark } from "@/components/brand/Mark";
import { site, whatsappLink } from "@/content/site";
import { AppointmentForm } from "./AppointmentForm";

export function Appointment({ defaultDept, defaultDoctor, id = "book" }: { defaultDept?: string; defaultDoctor?: string; id?: string }) {
  return (
    <section id={id} className="py-16 lg:py-24">
      <div className="wrap">
        <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-[radial-gradient(120%_120%_at_0%_0%,#1d6ff0_0%,#0a47ad_40%,#051c47_100%)] px-6 py-14 text-white sm:px-12 lg:px-16 lg:py-20">
          <div className="dot-field absolute inset-0 -z-10 opacity-60" aria-hidden />
          <Mark mono className="absolute -top-24 -right-24 -z-10 h-[28rem] w-[28rem] text-white/[0.06]" />

          <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div data-reveal>
              <p className="eyebrow !text-sky-200">Book an appointment</p>
              <h2 className="mt-5 text-h2 text-white">
                Book your visit <em className="text-sky-200">in a minute.</em>
              </h2>
              <p className="mt-5 text-lead text-white/75">
                Share a few details and our front desk will confirm a time with the right consultant.
              </p>
              <ul className="mt-10 space-y-4">
                <li>
                  <a href={site.phoneHref} className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 transition-colors hover:bg-white/15">
                    <Phone className="h-5 w-5 text-sky-200" aria-hidden />
                    <span>
                      <span className="block text-xs text-white/60">Call the hospital</span>
                      <span className="font-bold">{site.phone}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappLink("Hello Prime Care, I would like to book an appointment.")}
                    target="_blank"
                    rel="noopener"
                    className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 transition-colors hover:bg-white/15"
                  >
                    <MessageCircle className="h-5 w-5 text-sky-200" aria-hidden />
                    <span>
                      <span className="block text-xs text-white/60">Message on WhatsApp</span>
                      <span className="font-bold">Chat with our front desk</span>
                    </span>
                  </a>
                </li>
                <li className="flex items-center gap-4 p-4">
                  <Clock className="h-5 w-5 text-sky-200" aria-hidden />
                  <span className="font-bold">{site.hours}</span>
                </li>
              </ul>
            </div>
            <div data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
              <AppointmentForm defaultDept={defaultDept} defaultDoctor={defaultDoctor} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

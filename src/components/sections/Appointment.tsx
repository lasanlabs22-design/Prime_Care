import { CircleCheck, Clock, MessageCircle, Phone } from "lucide-react";
import { ParticleLogo } from "@/components/particles/ParticleLogo";
import { delay } from "@/components/ui/icons";
import { site, whatsappLink } from "@/content/site";
import { AppointmentForm } from "./AppointmentForm";

export function Appointment({ defaultDept, defaultDoctor, id = "book" }: { defaultDept?: string; defaultDoctor?: string; id?: string }) {
  return (
    <section id={id} className="section">
      <div className="wrap">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#501c54_0%,#3a1240_55%,#0b6f6c_130%)] p-6 sm:p-10 lg:p-14">
          <div className="absolute inset-y-0 left-[-8%] -z-10 hidden w-[55%] opacity-80 lg:block">
            <ParticleLogo tint="rgba(255,255,255,0.2)" count={2000} fit={0.8} size={1.7} cx={0.45} cy={0.62} />
          </div>

          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <div data-reveal className="text-white">
              <p className="eyebrow !text-[#7fd6d2]">Book an Appointment</p>
              <h2 className="mt-3 text-h2 !text-white">Book your visit in under a minute</h2>
              <span className="title-bar" />
              <p className="mt-5 text-white/75">Share a few details and our front desk will confirm a time with the right consultant.</p>
              <ul className="mt-6 space-y-2.5 text-sm text-white/85">
                {["Choose your speciality or doctor", "We confirm your slot by call or WhatsApp", "Visit at your confirmed time"].map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#7fd6d2]" aria-hidden /> {t}
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div className="flex items-center gap-3 rounded-xl bg-white/10 p-4">
                  <Phone className="h-5 w-5 shrink-0 text-[#7fd6d2]" aria-hidden />
                  <span className="leading-tight">
                    <span className="block text-xs text-white/60">Call us</span>
                    <a href={site.phoneHref} className="block font-head font-semibold hover:underline">
                      {site.phone}
                    </a>
                    <a href={site.phone2Href} className="mt-0.5 block font-head font-semibold hover:underline">
                      {site.phone2}
                    </a>
                  </span>
                </div>
                <a href={whatsappLink("Hello Prime Care, I would like to book an appointment.")} target="_blank" rel="noopener" className="flex items-center gap-3 rounded-xl bg-white/10 p-4 transition-colors hover:bg-white/15">
                  <MessageCircle className="h-5 w-5 text-[#7fd6d2]" aria-hidden />
                  <span className="leading-tight">
                    <span className="block text-xs text-white/60">WhatsApp</span>
                    <span className="font-head font-semibold">Chat with us</span>
                  </span>
                </a>
              </div>
              <p className="mt-5 flex items-center gap-2 text-sm text-white/75">
                <Clock className="h-4 w-4 text-[#7fd6d2]" aria-hidden /> {site.hours}
              </p>
            </div>

            <div data-reveal style={delay(120)} className="card p-6 sm:p-8">
              <h3 className="text-h3">Appointment request</h3>
              <p className="mt-1 mb-6 text-sm text-muted">Fields marked with * are required.</p>
              <AppointmentForm defaultDept={defaultDept} defaultDoctor={defaultDoctor} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

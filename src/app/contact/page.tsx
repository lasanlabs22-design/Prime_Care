import type { Metadata } from "next";
import { Appointment } from "@/components/sections/Appointment";
import { Faq } from "@/components/sections/Faq";
import { Visit } from "@/components/sections/Visit";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact & Book an Appointment",
  description: `Book an appointment at ${site.name}, ${site.address.line1}, Tirupati. Call ${site.phone} or request a slot on WhatsApp.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-32 lg:pt-40">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_80%_0%,#dceafe_0%,transparent_70%)]" />
        <div className="wrap max-w-4xl text-center">
          <p data-hero className="eyebrow">Contact</p>
          <h1 data-hero style={{ "--d": "100ms" } as React.CSSProperties} className="mt-6 text-display">
            We&apos;re here <em className="text-brand">when you need us.</em>
          </h1>
          <p data-hero style={{ "--d": "200ms" } as React.CSSProperties} className="mx-auto mt-6 max-w-2xl text-lead text-muted">
            Call, WhatsApp or send an appointment request below. For emergencies, call the hospital directly.
          </p>
        </div>
      </section>
      <Appointment />
      <Visit />
      <Faq />
    </>
  );
}

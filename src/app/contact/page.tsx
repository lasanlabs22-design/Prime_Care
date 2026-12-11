import type { Metadata } from "next";
import { Appointment } from "@/components/sections/Appointment";
import { Faq } from "@/components/sections/Faq";
import { Visit } from "@/components/sections/Visit";
import { PageBanner } from "@/components/ui/PageBanner";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact & Book an Appointment",
  description: `Book an appointment at ${site.name}, ${site.address.line1}, Tirupati. Call ${site.phone} or request a slot on WhatsApp.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        crumbs={[{ href: "/", label: "Home" }, { label: "Contact Us" }]}
        title="Contact Us & Book an Appointment"
        lead="Call, WhatsApp or send an appointment request. For emergencies, call the hospital directly."
      />
      <Appointment />
      <Visit />
      <Faq />
    </>
  );
}

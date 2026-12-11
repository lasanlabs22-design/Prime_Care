import type { Metadata } from "next";
import { Appointment } from "@/components/sections/Appointment";
import { Faq } from "@/components/sections/Faq";
import { Visit } from "@/components/sections/Visit";
import { PageBanner } from "@/components/ui/PageBanner";
import { site } from "@/content/site";
import { shareMeta } from "@/lib/share";

const description = `Book an appointment at ${site.name}, ${site.address.line1}, Tirupati. Call ${site.phone} or ${site.phone2}, or request a slot on WhatsApp.`;

export const metadata: Metadata = {
  title: "Contact & Book an Appointment",
  description,
  alternates: { canonical: "/contact" },
  ...shareMeta(`Book an Appointment | ${site.name}, Tirupati`, description, "/contact"),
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

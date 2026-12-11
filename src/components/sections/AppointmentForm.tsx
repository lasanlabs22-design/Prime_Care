"use client";

import { useState } from "react";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { departments } from "@/content/departments";
import { doctors } from "@/content/doctors";
import { site, whatsappLink } from "@/content/site";

const field =
  "mt-1.5 w-full rounded-xl border border-line bg-[#fdfafd] px-4 py-3 text-ink placeholder:text-muted/60 transition focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/20 focus:outline-none";
const label = "text-sm font-semibold text-ink";

/**
 * No backend: the request is handed to WhatsApp with every detail prefilled,
 * so the front desk receives it instantly and confirms the slot.
 */
export function AppointmentForm({ defaultDept = "", defaultDoctor = "" }: { defaultDept?: string; defaultDoctor?: string }) {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const dept = departments.find((d) => d.slug === f.get("dept"))?.name ?? "Not sure";
    const doc = doctors.find((d) => d.slug === f.get("doctor"))?.name ?? "Any available doctor";
    const lines = [
      "Hello Prime Care, I would like to book an appointment.",
      "",
      `Name: ${f.get("name")}`,
      `Phone: ${f.get("phone")}`,
      `Speciality: ${dept}`,
      `Doctor: ${doc}`,
      f.get("date") ? `Preferred date: ${f.get("date")}` : "",
      f.get("message") ? `Concern: ${f.get("message")}` : "",
    ].filter((l, i) => l !== "" || i === 1);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener");
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex min-h-[24rem] flex-col items-start justify-center" role="status">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-mintsoft text-accent">
          <MessageCircle className="h-6 w-6" aria-hidden />
        </span>
        <h3 className="mt-6 text-h3">Your request is ready in WhatsApp.</h3>
        <p className="mt-3 max-w-md text-muted">
          Press send in WhatsApp and our front desk will confirm your appointment time. If WhatsApp did not open, call us
          directly.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={site.phoneHref} className="btn btn-accent">
            <Phone className="h-4 w-4" aria-hidden /> {site.phone}
          </a>
          <button type="button" onClick={() => setSent(false)} className="btn btn-outline">
            New request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="block">
        <span className={label}>Full name <span className="text-rose">*</span></span>
        <input name="name" required autoComplete="name" placeholder="Your name" className={field} />
      </label>
      <label className="block">
        <span className={label}>Mobile number <span className="text-rose">*</span></span>
        <input
          name="phone"
          required
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          pattern="[0-9+\s\-]{10,15}"
          title="Enter a valid 10-digit mobile number"
          placeholder="10-digit mobile"
          className={field}
        />
      </label>
      <label className="block">
        <span className={label}>Speciality</span>
        <select name="dept" defaultValue={defaultDept} className={field}>
          <option value="">Not sure, please guide me</option>
          {departments.map((d) => (
            <option key={d.slug} value={d.slug}>
              {d.name}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className={label}>Doctor</span>
        <select name="doctor" defaultValue={defaultDoctor} className={field}>
          <option value="">Any available doctor</option>
          {doctors.map((d) => (
            <option key={d.slug} value={d.slug}>
              {d.name} ({d.qualifications[1]})
            </option>
          ))}
        </select>
      </label>
      <label className="block sm:col-span-2">
        <span className={label}>Preferred date (optional)</span>
        <input name="date" type="date" className={field} />
      </label>
      <label className="block sm:col-span-2">
        <span className={label}>Tell us briefly what&apos;s troubling you (optional)</span>
        <textarea name="message" rows={3} placeholder="e.g. pain in lower abdomen for two weeks" className={`${field} resize-none`} />
      </label>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">Sends your request to our front desk on WhatsApp. We confirm the time with you.</p>
        <button type="submit" className="btn btn-primary shrink-0">
          Request Appointment <ArrowRight className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </form>
  );
}

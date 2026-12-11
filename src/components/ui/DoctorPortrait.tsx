import Image from "next/image";
import { Mark } from "@/components/brand/Mark";
import type { Doctor } from "@/content/doctors";

/**
 * Doctor portrait. Until a real photo is supplied (doctor.photo), renders an
 * art-directed monogram panel rather than a stock face that could be mistaken
 * for the doctor.
 */
export function DoctorPortrait({ doctor, className = "", priority = false }: { doctor: Doctor; className?: string; priority?: boolean }) {
  if (doctor.photo) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={doctor.photo} alt={`Portrait of ${doctor.name}`} fill priority={priority} sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover object-top" />
      </div>
    );
  }
  return (
    <div
      className={`relative isolate overflow-hidden bg-[radial-gradient(120%_100%_at_20%_0%,#2f7cf0_0%,#0a4fb8_45%,#062a63_100%)] ${className}`}
      role="img"
      aria-label={`${doctor.name}, ${doctor.role}`}
    >
      <div className="dot-field absolute inset-0 opacity-70" />
      <Mark mono className="absolute -right-[18%] -bottom-[14%] w-[78%] text-white/[0.09]" />
      <div className="absolute inset-0 flex flex-col justify-between p-[8%]">
        <span className="text-[0.68rem] font-bold tracking-[0.28em] text-white/60 uppercase">Prime Care · Consultant</span>
        <div>
          <span className="block font-serif text-[clamp(5rem,12vw,9.5rem)] leading-[0.8] tracking-tight text-white">{doctor.initials}</span>
          <span className="mt-5 block h-px w-16 bg-white/40" />
          <span className="mt-4 block text-sm font-semibold text-white/80">{doctor.qualifications.join(" · ")}</span>
        </div>
      </div>
    </div>
  );
}

import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { LogoMark } from "@/components/brand/Logo";
import type { Doctor } from "@/content/doctors";

/**
 * Doctor portrait. Drop a photo at public/images/doctors/<slug>.jpg (or .png/.webp)
 * and it is used automatically at build time. Until then a neutral illustrated
 * portrait is shown, never a stock face that could be mistaken for the doctor.
 */
function findPhoto(slug: string) {
  for (const ext of ["jpg", "jpeg", "png", "webp"]) {
    const rel = `/images/doctors/${slug}.${ext}`;
    if (existsSync(join(process.cwd(), "public", rel))) return rel;
  }
  return null;
}

export function DoctorPortrait({ doctor, className = "", priority = false }: { doctor: Doctor; className?: string; priority?: boolean }) {
  const photo = findPhoto(doctor.slug);
  if (photo) {
    return (
      <div className={`relative overflow-hidden bg-lilac ${className}`}>
        <Image src={photo} alt={`Portrait of ${doctor.name}`} fill priority={priority} sizes="(min-width: 1280px) 400px, (min-width: 768px) 45vw, 92vw" className="object-cover object-top" />
      </div>
    );
  }
  return (
    <div className={`relative isolate overflow-hidden bg-[linear-gradient(160deg,#fbf6fb_0%,#f1e6f2_55%,#e3f3f2_100%)] ${className}`} role="img" aria-label={`${doctor.name}, ${doctor.role}`}>
      <LogoMark className="absolute top-[8%] right-[8%] h-[22%] w-auto opacity-[0.12]" />
      <svg viewBox="0 0 200 220" className="absolute inset-x-0 bottom-0 mx-auto h-[86%] w-auto" aria-hidden>
        {/* shoulders in a white coat */}
        <path d="M18 220c4-46 30-66 62-74h40c32 8 58 28 62 74z" fill="#fff" />
        <path d="M18 220c4-46 30-66 62-74h40c32 8 58 28 62 74z" fill="none" stroke="#e2d3e4" strokeWidth="2" />
        {/* scrubs under the coat */}
        <path d="M80 146l20 44 20-44z" fill="#501c54" opacity="0.88" />
        {/* lapels */}
        <path d="M80 146l20 44-30 30-12-56z M120 146l-20 44 30 30 12-56z" fill="#f6eff7" stroke="#e2d3e4" strokeWidth="1.5" />
        {/* neck and head */}
        <rect x="86" y="112" width="28" height="38" rx="12" fill="#c9a6a0" />
        <circle cx="100" cy="86" r="38" fill="#d7b3ac" />
        <path d="M62 86c0-26 17-42 38-42s38 16 38 42c-6-14-20-22-38-22s-32 8-38 22z" fill="#3a2a3c" />
        {/* stethoscope */}
        <path d="M84 150c-6 22-4 40 10 48m22-48c6 22 4 40-10 48" fill="none" stroke="#009e9a" strokeWidth="4" strokeLinecap="round" />
        <circle cx="100" cy="200" r="7" fill="#009e9a" />
        <circle cx="100" cy="200" r="3" fill="#fff" />
      </svg>
    </div>
  );
}

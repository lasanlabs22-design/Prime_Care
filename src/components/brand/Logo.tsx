import Image from "next/image";
import { LOGO_SRC } from "@/lib/logoPoints";

/** The Prime Care mark (vector trace of the hospital's logo). */
export function LogoMark({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return <Image src={LOGO_SRC} alt="" width={879} height={914} unoptimized priority={priority} className={className} aria-hidden />;
}

export function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span className={`grid shrink-0 place-items-center ${light ? "rounded-xl bg-white p-1.5" : ""}`}>
        <LogoMark priority className={compact ? "h-10 w-auto" : "h-12 w-auto"} />
      </span>
      <span className="flex flex-col leading-none whitespace-nowrap">
        <span className={`font-head text-[1.3rem] font-bold tracking-tight ${light ? "text-white" : "text-brand"}`}>
          Prime Care <span className={light ? "text-[#7fd6d2]" : "text-accent"}>Hospital</span>
        </span>
        <span className={`mt-1.5 text-[0.66rem] font-semibold tracking-[0.18em] uppercase ${light ? "text-white/60" : "text-muted"}`}>
          Tirupati · Committed to Care
        </span>
      </span>
    </span>
  );
}

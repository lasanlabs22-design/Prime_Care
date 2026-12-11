import { Mark } from "./Mark";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Mark className={`h-10 w-10 shrink-0 ${light ? "text-white" : ""}`} mono={light} />
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-[1.35rem] tracking-tight ${light ? "text-white" : "text-ink"}`}>
          Prime<span className={light ? "text-white/70" : "text-brand"}>Care</span>
        </span>
        <span className={`mt-1 text-[0.62rem] font-bold tracking-[0.24em] uppercase ${light ? "text-white/60" : "text-muted"}`}>
          Hospital · Tirupati
        </span>
      </span>
    </span>
  );
}

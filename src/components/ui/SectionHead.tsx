import type { ReactNode } from "react";

/** Pill label, two-tone heading and one supporting line. `accent` is the coloured half. */
export function SectionHead({
  eyebrow,
  title,
  accent,
  lead,
  light = false,
}: {
  eyebrow: string;
  title: ReactNode;
  accent?: ReactNode;
  lead?: ReactNode;
  light?: boolean;
}) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center text-center" data-reveal>
      <p className={`eyebrow ${light ? "eyebrow-light" : ""}`}>{eyebrow}</p>
      <h2 className={`mt-3.5 text-h2 font-extrabold ${light ? "!text-white" : ""}`}>
        {title} {accent ? <span className={light ? "text-[#f3c9dd]" : "text-plum"}>{accent}</span> : null}
      </h2>
      {lead ? <p className={`mt-3 max-w-xl text-[0.95rem] leading-relaxed ${light ? "text-white/80" : "text-muted"}`}>{lead}</p> : null}
    </div>
  );
}

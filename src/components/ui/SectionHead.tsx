import type { ReactNode } from "react";

export function SectionHead({
  eyebrow,
  title,
  lead,
  light = false,
  center = false,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`} data-reveal>
      <p className={`eyebrow ${light ? "!text-sky-300" : ""}`}>{eyebrow}</p>
      <h2 className={`mt-5 text-h2 ${light ? "text-white" : "text-ink"}`}>{title}</h2>
      {lead ? <p className={`mt-5 text-lead ${light ? "text-white/70" : "text-muted"}`}>{lead}</p> : null}
    </div>
  );
}

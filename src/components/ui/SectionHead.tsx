import type { ReactNode } from "react";

export function SectionHead({
  eyebrow,
  title,
  lead,
  light = false,
  left = false,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  light?: boolean;
  left?: boolean;
}) {
  return (
    <div className={`max-w-3xl ${left ? "" : "mx-auto text-center"}`} data-reveal>
      <p className={`eyebrow ${light ? "!text-[#7fd6d2]" : ""}`}>{eyebrow}</p>
      <h2 className={`mt-3 text-h2 ${light ? "!text-white" : ""}`}>{title}</h2>
      <span className={`title-bar ${left ? "" : "mx-auto"}`} />
      {lead ? <p className={`mt-5 text-lead ${light ? "text-white/75" : "text-muted"}`}>{lead}</p> : null}
    </div>
  );
}

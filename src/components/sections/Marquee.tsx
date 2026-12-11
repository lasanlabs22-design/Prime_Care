import { departments } from "@/content/departments";

const items = departments.flatMap((d) => d.procedures.slice(0, 4).map((p) => p.name));

export function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="border-y border-line bg-paper py-5" aria-label="Treatments available">
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <ul className="marquee">
          {row.map((t, i) => (
            <li key={i} aria-hidden={i >= items.length} className="flex items-center gap-8 pr-8 font-serif text-xl whitespace-nowrap text-ink/80 sm:text-2xl">
              {t}
              <span className="h-1.5 w-1.5 rounded-full bg-brand/50" aria-hidden />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

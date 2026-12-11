import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { ParticleLogo } from "@/components/particles/ParticleLogo";
import { delay } from "@/components/ui/icons";

/** Traditional inner-page title banner with breadcrumb and the particle logo. */
export function PageBanner({
  crumbs,
  title,
  lead,
  children,
}: {
  crumbs: { href?: string; label: string }[];
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(120deg,#fbf6fb_0%,#f3e9f4_60%,#e3f3f2_100%)]">
      <div className="absolute inset-y-0 right-0 hidden w-[42%] md:block">
        <ParticleLogo count={2200} fit={0.82} size={1.7} opacity={0.55} cx={0.6} />
      </div>
      <div className="wrap relative py-14 lg:py-20">
        <nav aria-label="Breadcrumb" data-hero>
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-1.5">
                {i > 0 ? <ChevronRight className="h-3.5 w-3.5" aria-hidden /> : null}
                {c.href ? (
                  <Link href={c.href} className="hover:text-brand">
                    {c.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-brand" aria-current="page">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 data-hero style={delay(100)} className="mt-4 max-w-2xl text-display">
          {title}
        </h1>
        <span data-hero style={delay(150)} className="title-bar" />
        {lead ? (
          <p data-hero style={delay(200)} className="mt-5 max-w-2xl text-lead text-muted">
            {lead}
          </p>
        ) : null}
        {children ? (
          <div data-hero style={delay(300)} className="mt-8">
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}

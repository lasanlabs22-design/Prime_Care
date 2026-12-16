"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NavigationArrowIcon, PhoneIcon } from "@/components/ui/phosphor";
import { WhatsAppIcon } from "@/components/ui/SocialLinks";
import { mapsLink, site, whatsappLink } from "@/content/site";

const actions = [
  { label: "Call", title: site.phone, note: "Speak to our front desk", href: site.phoneHref, color: "#7a3582", icon: <PhoneIcon weight="fill" className="h-6 w-6" />, external: false },
  { label: "WhatsApp", title: "Chat on WhatsApp", note: "Send a message or reports", href: whatsappLink("Hello Prime Care, I would like some help."), color: "#12924a", icon: <WhatsAppIcon className="h-6 w-6" />, external: true },
  { label: "Directions", title: "Get directions", note: "SGS Arts College Road", href: mapsLink, color: "#007f7c", icon: <NavigationArrowIcon weight="fill" className="h-6 w-6" />, external: true },
];

/**
 * Call, WhatsApp and directions on the right edge: a frosted capsule whose buttons stretch
 * into a coloured pill when pointed at. Phones have MobileActionBar instead, so the same
 * actions are never shown twice.
 *
 * On the home page it stays tucked away while the hero photograph is behind it, then
 * glides in once that has scrolled past, and leaves again on the way back up.
 */
export function QuickDock() {
  const home = usePathname() === "/";
  const [overHero, setOverHero] = useState(true);

  useEffect(() => {
    const hero = home ? document.getElementById("hero") : null;
    if (!hero) return;
    // Only the band of the screen that the dock itself occupies counts.
    const io = new IntersectionObserver(([e]) => setOverHero(e.isIntersecting), { rootMargin: "-32% 0px -32% 0px" });
    io.observe(hero);
    return () => io.disconnect();
  }, [home]);

  const hidden = home && overHero;

  return (
    <aside aria-label="Quick contact" inert={hidden} data-hidden={hidden} className="dock fixed top-1/2 right-2 z-30 hidden -translate-y-1/2 sm:block xl:right-4">
      <ul className="dock-tab grid gap-1 rounded-[1.6rem] border border-white/80 bg-white/75 p-1 shadow-[0_0_0_1px_rgb(107_42_113/0.09),0_24px_48px_-16px_rgb(54_16_59/0.38)] backdrop-blur-xl xl:p-1.5">
        {actions.map((a, i) => (
          <li key={a.label} className="dock-item" style={{ "--i": i, "--c": a.color } as React.CSSProperties}>
            <a
              href={a.href}
              {...(a.external ? { target: "_blank", rel: "noopener" } : {})}
              aria-label={`${a.label}: ${a.title}`}
              className="group relative grid h-11 w-11 place-items-center rounded-[1.25rem] xl:h-[4.25rem] xl:w-[4.5rem]"
            >
              {/* The pill: grows leftwards from behind the button */}
              <span
                aria-hidden
                className="absolute inset-y-0 right-0 flex w-full items-center overflow-hidden rounded-[inherit] bg-[var(--c)] text-white opacity-0 shadow-[0_18px_32px_-14px_var(--c)] transition-[width,opacity] duration-[450ms] ease-[cubic-bezier(0.2,0.9,0.25,1)] group-hover:w-[16.5rem] group-hover:opacity-100 group-focus-visible:w-[16.5rem] group-focus-visible:opacity-100 xl:group-hover:w-[18rem] xl:group-focus-visible:w-[18rem]"
              >
                <span className="absolute right-[3.6rem] translate-x-4 text-right whitespace-nowrap opacity-0 transition-[translate,opacity] delay-75 duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 xl:right-[5.1rem]">
                  <span className="block font-head text-[0.98rem] leading-tight font-bold">{a.title}</span>
                  <span className="mt-1 block text-[0.78rem] leading-tight text-white/85">{a.note}</span>
                </span>
              </span>
              <span className="relative grid justify-items-center gap-1.5 text-[var(--c)] transition-colors duration-200 group-hover:text-white group-focus-visible:text-white">
                {a.icon}
                <span className="hidden text-[0.7rem] leading-none font-semibold xl:block">{a.label}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

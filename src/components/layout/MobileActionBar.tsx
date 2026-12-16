import Link from "next/link";
import { CalendarCheckIcon, MapPinIcon, PhoneCallIcon } from "@/components/ui/phosphor";
import { WhatsAppIcon } from "@/components/ui/SocialLinks";
import { mapsLink, site, whatsappLink } from "@/content/site";

/** Always-reachable actions on phones, where most patients will arrive. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_-12px_rgb(54_16_59/0.25)] sm:hidden">
      <div className="grid grid-cols-4 font-head text-[0.76rem] font-semibold">
        <a href={site.phoneHref} className="flex flex-col items-center gap-1 py-2.5 text-ink">
          <PhoneCallIcon weight="duotone" className="h-6 w-6 text-plum" aria-hidden /> Call
        </a>
        <a href={whatsappLink("Hello Prime Care, I would like to book an appointment.")} target="_blank" rel="noopener" className="flex flex-col items-center gap-1 border-l border-line py-2.5 text-ink [&>svg]:text-[#1faa53]">
          <WhatsAppIcon className="my-px h-[1.375rem] w-[1.375rem]" /> WhatsApp
        </a>
        <a href={mapsLink} target="_blank" rel="noopener" className="flex flex-col items-center gap-1 border-l border-line py-2.5 text-ink">
          <MapPinIcon weight="duotone" className="h-6 w-6 text-accent" aria-hidden /> Directions
        </a>
        <Link href="/contact#book" className="flex flex-col items-center gap-1 bg-brand py-2.5 text-white">
          <CalendarCheckIcon weight="duotone" className="h-6 w-6" aria-hidden /> Book
        </Link>
      </div>
    </div>
  );
}

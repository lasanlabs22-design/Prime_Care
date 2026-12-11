import Link from "next/link";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { site, whatsappLink } from "@/content/site";

/** Always-reachable actions on phones, where most patients will arrive. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_-12px_rgb(54_16_59/0.25)] sm:hidden">
      <div className="grid grid-cols-3 font-head text-[0.8rem] font-semibold">
        <a href={site.phoneHref} className="flex flex-col items-center gap-1 py-3 text-ink">
          <Phone className="h-5 w-5 text-brand" aria-hidden /> Call
        </a>
        <a href={whatsappLink("Hello Prime Care, I would like to book an appointment.")} target="_blank" rel="noopener" className="flex flex-col items-center gap-1 bg-accent py-3 text-white">
          <MessageCircle className="h-5 w-5" aria-hidden /> WhatsApp
        </a>
        <Link href="/contact#book" className="flex flex-col items-center gap-1 bg-brand py-3 text-white">
          <CalendarCheck className="h-5 w-5" aria-hidden /> Book
        </Link>
      </div>
    </div>
  );
}

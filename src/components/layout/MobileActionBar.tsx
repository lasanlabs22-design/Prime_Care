import Link from "next/link";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { site, whatsappLink } from "@/content/site";

/** Always-reachable actions on phones, where most patients will arrive. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl sm:hidden">
      <div className="grid grid-cols-3 text-[0.8rem] font-bold">
        <a href={site.phoneHref} className="flex flex-col items-center gap-1 py-3 text-ink">
          <Phone className="h-5 w-5 text-brand" aria-hidden /> Call
        </a>
        <a href={whatsappLink("Hello Prime Care, I would like to book an appointment.")} target="_blank" rel="noopener" className="flex flex-col items-center gap-1 py-3 text-ink">
          <MessageCircle className="h-5 w-5 text-mint" aria-hidden /> WhatsApp
        </a>
        <Link href="/contact#book" className="flex flex-col items-center gap-1 bg-brand py-3 text-white">
          <CalendarCheck className="h-5 w-5" aria-hidden /> Book
        </Link>
      </div>
    </div>
  );
}

import { ArrowUpRight, Instagram, MessageSquareHeart, Star } from "lucide-react";
import { delay } from "@/components/ui/icons";
import { mapsLink, site } from "@/content/site";

/** Social proof from real sources only: the Google rating and Instagram. No invented testimonials. */
export function Reviews() {
  return (
    <section className="section bg-lilac">
      <div className="wrap grid gap-6 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div data-reveal className="card flex flex-col justify-between gap-8 p-8 lg:p-10">
          <div>
            <p className="eyebrow">Patient Reviews</p>
            <h2 className="mt-3 text-h2">Rated {site.rating.value} out of 5 by our patients</h2>
            <span className="title-bar" />
          </div>
          <div className="flex flex-wrap items-end gap-6">
            <div>
              <p className="font-head text-6xl leading-none font-bold text-brand">{site.rating.value}</p>
              <span className="mt-2 flex text-amber-400" aria-label={`${site.rating.value} out of 5 stars`}>
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" aria-hidden />
                ))}
              </span>
            </div>
            <p className="max-w-[16rem] text-sm text-muted">Based on {site.rating.count} Google reviews from patients and families in Tirupati.</p>
          </div>
          <a href={mapsLink} target="_blank" rel="noopener" className="btn btn-primary w-fit">
            Read reviews on Google <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>

        <a href={mapsLink} target="_blank" rel="noopener" data-reveal style={delay(100)} className="card card-hover flex flex-col p-8">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-rosesoft text-rose">
            <MessageSquareHeart className="h-6 w-6" aria-hidden />
          </span>
          <h3 className="mt-6 text-h3">Visited us recently?</h3>
          <p className="mt-2 text-sm text-muted">Your feedback helps other families choose with confidence. Share your experience on Google.</p>
          <span className="mt-auto inline-flex items-center gap-2 pt-6 font-head text-sm font-semibold text-brand">
            Write a review <ArrowUpRight className="h-4 w-4" aria-hidden />
          </span>
        </a>

        <a href={site.social.instagram} target="_blank" rel="noopener" data-reveal style={delay(200)} className="card card-hover flex flex-col p-8">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-mintsoft text-accent">
            <Instagram className="h-6 w-6" aria-hidden />
          </span>
          <h3 className="mt-6 text-h3">Health tips on Instagram</h3>
          <p className="mt-2 text-sm text-muted">Follow us for women&apos;s health advice, menopause and period care tips, and hospital updates.</p>
          <span className="mt-auto inline-flex items-center gap-2 pt-6 font-head text-sm font-semibold text-brand">
            @primecare_hospital_tirupati <ArrowUpRight className="h-4 w-4" aria-hidden />
          </span>
        </a>
      </div>
    </section>
  );
}

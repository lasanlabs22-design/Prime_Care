import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, GraduationCap, Search } from "lucide-react";
import { delay } from "@/components/ui/icons";

/**
 * Layers, back to front: the care photograph, a pale wash under the copy, the oversized
 * name, then a transparent cut-out of the people in that same photograph, so the name
 * passes behind them. The two images must be the same size and framing.
 */
export function Hero() {
  const frame = "absolute top-0 right-0 h-[72vw] max-h-[34rem] w-full lg:h-full lg:max-h-none lg:w-[66%] xl:w-[76%] 2xl:w-[68%]";
  const photo = "object-cover object-[85%_0%]";
  return (
    <section id="hero" className="relative isolate overflow-hidden bg-[#f7f0f8]">
      <div className={`${frame} -z-30`}>
        <Image src="/images/generated/hero.webp" alt="A nurse holding a smiling patient's hands" fill priority sizes="(min-width: 1024px) 76vw, 100vw" className={photo} />
        <div aria-hidden className="absolute inset-0 bg-[#b98bc0]/20 mix-blend-multiply" />
      </div>
      <div aria-hidden className="absolute inset-x-0 top-0 -z-20 h-[72vw] max-h-[34rem] bg-[linear-gradient(180deg,rgb(247_240_248/0.5)_0%,transparent_40%,transparent_62%,#f7f0f8_100%)] lg:h-full lg:max-h-none lg:bg-[linear-gradient(180deg,transparent_78%,#f7f0f8_100%),linear-gradient(90deg,#f7f0f8_0%,#f7f0f8_36%,rgb(247_240_248/0.72)_46%,rgb(247_240_248/0.12)_62%,transparent_72%)] 2xl:bg-[linear-gradient(180deg,transparent_78%,#f7f0f8_100%),linear-gradient(90deg,#f7f0f8_0%,#f7f0f8_40%,rgb(247_240_248/0.72)_50%,rgb(247_240_248/0.12)_64%,transparent_74%)]" />
      <div aria-hidden className={`${frame} pointer-events-none -z-[5] [mask-image:linear-gradient(to_bottom,black_62%,transparent_98%)] lg:[mask-image:linear-gradient(to_bottom,black_74%,transparent_99%)]`}>
        <Image src="/images/generated/hero-people.webp" alt="" fill priority sizes="(min-width: 1024px) 76vw, 100vw" className={`${photo} lg:[mask-image:linear-gradient(to_right,transparent,black_14%)]`} />
      </div>
      <div className="mx-auto w-full max-w-[82rem] lg:min-h-[45.5rem] lg:px-8">
        <div aria-hidden className="hero-word absolute -z-10 inset-x-0 top-[2vw] text-center text-[18.4vw] lg:top-0 lg:left-[calc(max(0px,(100%-82rem)/2)+2rem)] lg:text-left lg:text-[calc((min(100vw,82rem)_-_4rem)/4.93)]">
          <span className="opacity-60">Prime</span>
          <span className="ml-[0.2em] opacity-90">Care</span>
        </div>

        <div aria-hidden className="h-[72vw] max-h-[34rem] lg:hidden" />
        <div className="relative -mt-12 px-[var(--gutter)] pb-12 sm:-mt-14 lg:mt-0 lg:max-w-[20.5rem] xl:max-w-[27rem] min-[1400px]:max-w-[31rem] lg:px-0 lg:pt-44 lg:pb-16">
          <ul data-hero className="flex flex-wrap gap-1.5 sm:gap-2 lg:w-max [&>li]:max-sm:px-2.5 [&>li]:max-sm:text-[0.6rem] [&>li]:max-sm:tracking-[0.05em]">
            <li className="inline-flex items-center gap-2 rounded-full border border-plum-200 bg-[#f6ecf7] px-3.5 py-2 text-[0.68rem] font-bold tracking-[0.09em] text-plum-600 uppercase">
              <GraduationCap className="h-4 w-4" aria-hidden /> MS-Qualified Specialists
            </li>
          </ul>
          <h1 data-hero style={delay(100)} className="mt-5 font-hero text-[clamp(2.6rem,5vw,4rem)] leading-[1.06] font-extrabold tracking-[-0.02em]">
            Expert hands, <span className="block text-plum">gentle care.</span>
          </h1>
          <span data-hero style={delay(150)} className="mt-6 block h-[3px] w-[4.5rem] rounded-full bg-rose" />
          <p data-hero style={delay(200)} className="mt-6 max-w-lg font-head text-[clamp(1.1rem,1.6vw,1.35rem)] leading-snug font-bold tracking-tight text-ink">
            Tirupati&apos;s multi speciality hospital for women&apos;s health, surgery and urology
          </p>
          <p data-hero style={delay(260)} className="mt-4 max-w-lg text-[0.97rem] leading-relaxed text-muted">
            Deliveries, keyhole surgery, kidney stones, varicose veins and fractures, treated by specialist consultants who stay
            with you from the first visit to full recovery.
          </p>
          <div data-hero style={delay(320)} className="mt-8 grid grid-cols-2 gap-3 sm:flex lg:w-max">
            <Link href="/contact#book" className="btn btn-primary !px-4 sm:!px-6">
              <CalendarCheck className="h-[1.15rem] w-[1.15rem]" aria-hidden /> Book Appointment
            </Link>
            <Link href="/#doctors" className="btn btn-outline !px-4 sm:!px-6">
              <Search className="h-[1.15rem] w-[1.15rem]" aria-hidden /> Find a Doctor
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

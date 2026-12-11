# Prime Care Hospital, Tirupati

Marketing site for Prime Care Hospital. Next.js 16 (App Router), React 19, Tailwind 4, three.js.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (all pages prerendered)
npm run lint
npm run typecheck
```

Deploys to Vercel as-is (`vercel.json`).

## Where things live

| What | File |
| --- | --- |
| Phone, WhatsApp, address, hours, domain, rating | `src/content/site.ts` |
| Doctors (bios, focus areas, photos) | `src/content/doctors.ts` |
| Departments, conditions, procedures | `src/content/departments.ts` |
| Care programmes, patient journey, FAQs | `src/content/offers.ts` |
| Colours and type scale | `src/app/globals.css` (`:root` tokens) |
| Particle intro | `src/components/intro/` (`engine.ts` = three.js, `IntroLoader.tsx` = timing) |
| Logo geometry (shared by SVG mark and particles) | `src/components/brand/geometry.ts` |

The intro plays once per browser session, is skipped for `prefers-reduced-motion`,
and falls back to an animated SVG when WebGL is unavailable. Press Esc or "Skip intro" to skip.

Appointment requests open WhatsApp with the details prefilled (no backend needed).

## Before launch

- [ ] Confirm phone / WhatsApp number (currently from Justdial) in `site.ts`
- [ ] Confirm "Open 24 hours", insurance/cashless help, and the care programme contents
- [ ] Confirm keyhole (laparoscopic) surgery is offered, and the ortho/urology services list
- [ ] Doctor portraits: add to `public/images/doctors/` and set `photo` in `doctors.ts`
- [ ] Official logo: replace the mark in `src/components/brand/` if the hospital has one
- [ ] Replace stock photos in `public/images/` with real hospital photography where possible (Unsplash licence)
- [ ] Set the production domain in `site.ts` (`url`)

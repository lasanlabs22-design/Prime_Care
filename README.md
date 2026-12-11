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
| Phone, WhatsApp, address, hours, domain, Google rating | `src/content/site.ts` |
| Doctors (bios, focus areas) | `src/content/doctors.ts` |
| Doctor photos | `public/images/doctors/<slug>.jpg` (picked up automatically at build) |
| Departments, conditions, procedures | `src/content/departments.ts` |
| Care packages, patient journey, FAQs | `src/content/offers.ts` |
| Colours and type scale (from the logo) | `src/app/globals.css` (`:root` tokens) |
| Logo | `public/brand/primecare-mark.svg` |
| Particle intro (three.js) | `src/components/intro/` |
| On-page particle logo (2D canvas) | `src/components/particles/ParticleLogo.tsx` |

Every particle effect samples its positions and colours from the logo SVG (`src/lib/logoPoints.ts`),
so replacing that one file updates the intro and all on-page particles.

The intro plays once per browser session, is skipped for `prefers-reduced-motion`,
and falls back to a static logo when WebGL is unavailable. Esc or "Skip intro" skips it.

Appointment requests open WhatsApp with the details prefilled (no backend needed).

## Before launch

- [ ] Doctor photos: save as `public/images/doctors/dr-rekha-p.jpg` and `dr-pavan-chandhar-d.jpg`, then rebuild
- [ ] Logo: `primecare-mark.svg` is traced from the 150px Instagram picture; replace with the official vector file if available
- [ ] Confirm phone / WhatsApp number (currently from Justdial) in `site.ts`
- [ ] Confirm "Open 24 hours", insurance/cashless help, and the care package contents
- [ ] Confirm laparoscopic surgery is offered, and the ortho/urology services list
- [ ] Replace stock photos in `public/images/` with real hospital photography where possible (Unsplash licence)
- [ ] Set the production domain in `site.ts` (`url`)
- [ ] Update the Google rating in `site.ts` periodically

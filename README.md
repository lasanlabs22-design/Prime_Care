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
| Phone numbers, WhatsApp, address, hours, share description | `src/content/site.ts` |
| Doctors (bios, focus areas) | `src/content/doctors.ts` |
| Doctor photos | `public/images/doctors/<slug>.jpg` (picked up automatically at build) |
| Departments, conditions, procedures | `src/content/departments.ts` |
| Home page copy: promises, signature treatments, patient stay, second opinion | `src/content/home.ts` |
| FAQs | `src/content/faqs.ts` |
| Pictures to generate or replace | `docs/image-prompts.md`, `public/images/generated/` |
| Colours and type scale (from the logo) | `src/app/globals.css` (`:root` tokens) |
| Logo | `public/brand/primecare-mark.svg` |
| Particle intro (three.js) | `src/components/intro/` |
| On-page particle logo (WebGL) | `src/components/particles/ParticleLogo.tsx` |

Every particle effect samples its positions and colours from the logo SVG (`src/lib/logoPoints.ts`),
so replacing that one file updates the intro and all on-page particles. The caduceus shown on the way to
the contact page is sampled the same way from `public/brand/caduceus.png`.

The intro plays once per browser session, is skipped for `prefers-reduced-motion`,
and falls back to a static logo when WebGL is unavailable. Esc or "Skip intro" skips it.

Appointment requests open WhatsApp with the details prefilled (no backend needed).

## Before launch

- [x] Doctor photos added (`public/images/doctors/<slug>.jpg`, enlarged from 512x568 originals). Higher-resolution versions would look sharper on retina screens
- [ ] Logo: `primecare-mark.svg` is traced from the 150px Instagram picture; replace with the official vector file if available
- [ ] Confirm +91 97319 92071 is the right WhatsApp number (second line +91 91218 21843 is from the client)
- [ ] Confirm "Open 24 hours", insurance/cashless help, and that second opinions are offered as described
- [ ] Each consultant reads and approves the signature treatment text in `src/content/home.ts`
- [ ] Add real patient reviews (`stories`) and confirmed insurers (`insurers`) in `src/content/home.ts`; both sections stay hidden until then
- [ ] Confirm laparoscopic surgery is offered, and the ortho/urology services list
- [ ] Patient and nurse pictures are AI-generated; replace with real, consented hospital photography when available. Add a real building photo as `public/images/generated/hospital.webp` to show the hospital section
- [ ] When a custom domain is added, set `NEXT_PUBLIC_SITE_URL` in Vercel (until then the Vercel production URL is used for share cards and canonical links)

## Link previews

`src/app/opengraph-image.jpg` (1200x630, about 95 KB) is the card shown when the site is shared on WhatsApp, Facebook or X. Keep it under 300 KB so WhatsApp displays it. Inner pages reuse it via `src/lib/share.ts`.

All essential content sits in the centre 600px of the card, because WhatsApp often crops previews to a centre square.

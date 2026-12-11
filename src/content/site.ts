/**
 * Single source of truth for hospital facts.
 * Items marked CONFIRM came from third-party directories (Justdial / IndiaOnline),
 * not from the hospital. Verify with the client before launch.
 */

function siteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const site = {
  name: "Prime Care Hospital",
  shortName: "Prime Care",
  city: "Tirupati",
  tagline: "Committed to Care",
  // Google Business listing title.
  descriptor: "Best Gynecologist & Multi Speciality Hospital in Tirupati",
  description:
    "Prime Care Hospital, Tirupati: multi speciality care in obstetrics & gynaecology, general and laparoscopic surgery, varicose veins, urology & andrology and orthopaedics, led by Dr. Rekha P, Dr. Pavan Chandhar D and Dr. Vinay Bharadwaj.",
  // Absolute site address for share cards, canonical links and the sitemap.
  // Set NEXT_PUBLIC_SITE_URL once a custom domain is live; until then Vercel's
  // production domain is used automatically (VERCEL_PROJECT_PRODUCTION_URL).
  url: siteUrl(),
  /** Short pitch for link previews (WhatsApp, Facebook, X). */
  shareDescription:
    "Multi speciality hospital in Tirupati for women's health, surgery and urology. Specialist consultants Dr. Rekha P (OBG), Dr. Pavan Chandhar D (General Surgery) and Dr. Vinay Bharadwaj (Urology). Book an appointment online.",

  // Matches the Google Business listing.
  address: {
    line1: "Bachala Towers, SGS Arts College Road, STV Nagar",
    line2: "Tirupati, Andhra Pradesh 517501",
    postalCode: "517501",
    mapsQuery: "Prime Care Hospital, SGS Arts College Road, Tirupati",
  },

  // Primary number (also used for WhatsApp) and the second hospital line from the client.
  phone: "+91 97319 92071",
  phoneHref: "tel:+919731992071",
  phone2: "+91 91218 21843",
  phone2Href: "tel:+919121821843",
  whatsapp: "919731992071",

  // CONFIRM: Justdial lists the hospital as open 24 hours.
  hours: "Open 24 hours",

  social: {
    instagram: "https://www.instagram.com/primecare_hospital_tirupati/",
    youtube: "https://www.youtube.com/@primecarehospital-h2z",
    facebook: "https://www.facebook.com/profile.php?id=61585344429943",
  },
} as const;

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.mapsQuery)}`;
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(site.address.mapsQuery)}&output=embed`;

/** WhatsApp deep link with a prefilled message. */
export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

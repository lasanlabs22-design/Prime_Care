/**
 * Single source of truth for hospital facts.
 * Items marked CONFIRM came from third-party directories (Justdial / IndiaOnline),
 * not from the hospital. Verify with the client before launch.
 */
export const site = {
  name: "Prime Care Hospital",
  shortName: "Prime Care",
  city: "Tirupati",
  tagline: "Committed to Care",
  // Google Business listing title.
  descriptor: "Best Gynecologist & Multi Speciality Hospital in Tirupati",
  description:
    "Prime Care Hospital, Tirupati: multi speciality care in obstetrics & gynaecology, general and laparoscopic surgery, varicose veins, urology & andrology and orthopaedics, led by Dr. Rekha P, Dr. Pavan Chandhar D and Dr. Vinay Bharadwaj.",
  // CONFIRM: final production domain.
  url: "https://primecarehospitaltirupati.com",

  // Matches the Google Business listing.
  address: {
    line1: "Bachala Towers, SGS Arts College Road, STV Nagar",
    line2: "Tirupati, Andhra Pradesh 517501",
    postalCode: "517501",
    mapsQuery: "Prime Care Hospital, SGS Arts College Road, Tirupati",
  },

  // CONFIRM: number taken from Justdial.
  phone: "+91 97319 92071",
  phoneHref: "tel:+919731992071",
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

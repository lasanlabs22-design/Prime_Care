/**
 * Care programmes shown under "What Prime Care offers".
 * No prices are published: confirm package contents and pricing with the client.
 */
export type Program = {
  title: string;
  tag: string;
  body: string;
  includes: string[];
  image?: string;
  imageAlt?: string;
};

export const programs: Program[] = [
  {
    title: "Maternity Care",
    tag: "Pregnancy to newborn",
    body: "One team from your first positive test to your baby's first check-up.",
    includes: ["Antenatal check-ups every trimester", "Normal & caesarean delivery", "High-risk pregnancy monitoring", "Postnatal & newborn care"],
    image: "/images/newborn-feet.jpg",
    imageAlt: "A newborn's feet wrapped in a soft white towel",
  },
  {
    title: "Women's Wellness",
    tag: "Every age",
    body: "Unhurried consultations for the concerns women often put off.",
    includes: ["Period, PCOS & thyroid concerns", "Menopause guidance", "Fertility evaluation", "Family planning advice"],
    image: "/images/care-hands.jpg",
    imageAlt: "Two people holding hands in reassurance",
  },
  {
    title: "Day-care & Short-stay Surgery",
    tag: "Back home sooner",
    body: "Many procedures need only a short admission when they are suitable.",
    includes: ["Lumps, cysts & lipoma", "Circumcision", "Selected piles & fissure procedures", "Tubectomy"],
  },
  {
    title: "Varicose Vein Assessment",
    tag: "Legs that feel lighter",
    body: "A full evaluation of leg veins with a clear treatment recommendation.",
    includes: ["Clinical vein examination", "Doppler mapping", "Treatment plan per leg"],
  },
  {
    title: "Insurance & Cashless Help",
    tag: "Less paperwork",
    body: "Our front desk helps you check your policy and process claims.",
    includes: ["Policy & coverage check", "Pre-authorisation support", "Claim documentation"],
  },
  {
    title: "Round-the-clock Care",
    tag: "Day & night",
    body: "Admissions, deliveries and emergencies, whenever they happen.",
    includes: ["Emergency assessment", "Labour & delivery", "In-patient nursing"],
  },
];

export const journey = [
  { step: "01", title: "Book a consultation", body: "Call, WhatsApp or send a request online. We confirm a time that suits you." },
  { step: "02", title: "Meet the specialist", body: "Your consultant examines you, orders only the tests you need and explains the diagnosis." },
  { step: "03", title: "A clear plan", body: "Options, expected stay and recovery time are discussed before any treatment begins." },
  { step: "04", title: "Treatment & recovery", body: "Surgery or care by the same team, followed by reviews until you are fully back on your feet." },
];

export const faqs = [
  {
    q: "How do I book an appointment?",
    a: "Call the hospital, message us on WhatsApp, or use the appointment form on this site. Our team will confirm your date and time.",
  },
  {
    q: "Which doctor should I see?",
    a: "For pregnancy, periods, PCOS, fertility or menopause, book with Dr. Rekha P (Obstetrics & Gynaecology). For hernia, gallbladder, piles, varicose veins, lumps or wounds, book with Dr. Pavan Chandhar D (General Surgery). For kidney stones, prostate or urinary problems, and men's fertility or sexual health, book with Dr. Vinay Bharadwaj (Urology & Andrology). If you are unsure, call us and we will guide you.",
  },
  {
    q: "Do you help with health insurance?",
    a: "Yes. Bring your insurance card and ID, and our front desk will help check your policy and the cashless or reimbursement process.",
  },
  {
    q: "Will I need to stay in hospital after surgery?",
    a: "It depends on the procedure. Many minor procedures are day-care, while procedures like gallbladder or hernia surgery usually need a short stay. Your surgeon will tell you before admission.",
  },
  {
    q: "What should I bring to my first visit?",
    a: "Previous prescriptions, test reports, scans and a list of current medicines. For pregnancy visits, bring your antenatal card if you have one.",
  },
];

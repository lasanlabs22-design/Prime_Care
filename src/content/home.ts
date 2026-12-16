/**
 * Home page copy. Nothing here may be invented: no patient counts, success rates,
 * reviews, insurer logos or accreditations until the hospital supplies them.
 */

export const promises = [
  {
    image: "/images/generated/promise-costs.webp",
    alt: "A billing counsellor explaining a printed cost estimate to a couple",
    color: "#e7962a",
    title: ["Costs Explained", "Before Admission"],
    body: "You hear the expected cost, hospital stay and recovery time before you decide on treatment.",
  },
  {
    image: "/images/generated/promise-insurance.webp",
    alt: "An insurance coordinator taking a health card from an elderly patient and his daughter",
    color: "#6b5bd2",
    title: ["Help With Insurance", "& Cashless Claims"],
    body: "Our front desk checks your policy, prepares the paperwork and follows up on your claim with you.",
  },
  {
    image: "/images/generated/promise-specialist.webp",
    alt: "A senior doctor resting a reassuring hand on a patient's arm during a consultation",
    color: "#db5a82",
    title: ["One Specialist,", "Start to Finish"],
    body: "The consultant who examines you also plans your treatment, performs it and reviews your recovery.",
  },
] as const;

export type Technique = { image: string; alt: string; title: string; body: string; href: string };

export const techniques: Technique[] = [
  {
    image: "/images/generated/technique-laparoscopy.webp",
    alt: "A surgical team in blue gowns watching a monitor during keyhole surgery",
    title: "Laparoscopic Surgery",
    body: "Keyhole surgery through small cuts with a camera, for suitable gallbladder, hernia, appendix and gynaecology cases.",
    href: "/departments/general-surgery",
  },
  {
    image: "/images/generated/technique-maternity.webp",
    alt: "A nurse placing a newborn in the arms of a smiling mother",
    title: "Delivery & Caesarean Care",
    body: "Normal and caesarean births led by an obstetrician, with closer monitoring for high-risk pregnancies.",
    href: "/departments/obstetrics-gynaecology",
  },
  {
    image: "/images/generated/technique-urology.webp",
    alt: "A technician performing a kidney ultrasound on a patient",
    title: "Stone & Prostate Treatment",
    body: "Kidney stones, prostate enlargement and urinary problems treated by a consultant urologist.",
    href: "/departments/urology",
  },
  {
    image: "/images/generated/technique-daycare.webp",
    alt: "A nurse handing a file to a patient who is ready to go home",
    title: "Day-care Procedures",
    body: "Lumps, cysts, circumcision and selected piles procedures, often with no overnight stay.",
    href: "/departments/general-surgery",
  },
];

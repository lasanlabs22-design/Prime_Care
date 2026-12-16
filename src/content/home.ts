/**
 * Home page copy. Nothing here may be invented: no patient counts, success rates,
 * reviews, insurer logos or accreditations until the hospital supplies them.
 */

import type { IconName } from "@/components/ui/Icon3D";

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

/**
 * The treatments the hospital is proudest of, told from the patient's side. General
 * information only: have the consultant for each department approve it before launch.
 */
export type SignatureWork = {
  department: string; // department slug
  image: string;
  alt: string;
  label: string;
  title: [string, string];
  body: string;
  /** CSS gradient for the panel. */
  ground: string;
  works: { icon: IconName; title: string; how: string; gain: string }[];
};

export const signatureWork: SignatureWork[] = [
  {
    department: "obstetrics-gynaecology",
    image: "/images/generated/panel-women.webp",
    alt: "A nurse checking the blood pressure of a smiling pregnant woman",
    label: "Women's health & maternity",
    title: ["From first heartbeat", "to first cry"],
    body: "Pregnancy care, childbirth and gynaecological surgery from a team that knows your history.",
    ground: "linear-gradient(120deg, #7d2b63 0%, #b04c7c 52%, #e08796 100%)",
    works: [
      {
        icon: "booties",
        title: "High-risk pregnancy & delivery",
        how: "Closer checks for BP, sugar, thyroid or twins, with a normal or caesarean birth planned in advance.",
        gain: "A birth plan ready before labour begins",
      },
      {
        icon: "fibroids",
        title: "Fibroid removal",
        how: "Myomectomy removes the fibroids and keeps the uterus in place.",
        gain: "An option for women who still hope to conceive",
      },
      {
        icon: "uterus",
        title: "Hysterectomy",
        how: "For heavy bleeding, large fibroids or prolapse, once simpler treatments have been considered.",
        gain: "An end to years of heavy bleeding",
      },
    ],
  },
  {
    department: "general-surgery",
    image: "/images/generated/panel-surgery.webp",
    alt: "A nurse supporting a smiling patient resting in bed after surgery",
    label: "General & laparoscopic surgery",
    title: ["Precise surgery,", "planned around recovery"],
    body: "A confirmed diagnosis, a careful operation and follow-up until you are back on your feet.",
    ground: "linear-gradient(120deg, #3d1546 0%, #6b2a71 52%, #a95bb1 100%)",
    works: [
      {
        icon: "gallbladder",
        title: "Keyhole gallbladder removal",
        how: "The stone-filled gallbladder is removed through a few small cuts, guided by a camera.",
        gain: "Smaller scars and usually a short stay",
      },
      {
        icon: "mesh",
        title: "Hernia mesh repair",
        how: "The gap in the muscle wall is closed and strengthened with mesh, by open or keyhole surgery.",
        gain: "A stronger wall and a guided return to work",
      },
      {
        icon: "leg-veins",
        title: "Varicose vein surgery",
        how: "A Doppler scan maps the faulty veins first, so treatment targets the ones causing trouble.",
        gain: "Relief from heaviness, aching and swelling",
      },
    ],
  },
  {
    department: "urology",
    image: "/images/generated/panel-urology.webp",
    alt: "A nurse explaining a report on a tablet to a patient",
    label: "Urology & men's health",
    title: ["Relief from pain,", "answers in private"],
    body: "Kidney, prostate and men's health problems handled with a clear diagnosis and complete discretion.",
    ground: "linear-gradient(120deg, #0a4f55 0%, #04807f 52%, #35b3ab 100%)",
    works: [
      {
        icon: "kidney-stones",
        title: "Kidney stone treatment",
        how: "The size and position of the stone decide the route: medicines to help it pass, or a procedure to remove it.",
        gain: "Relief now, and advice to prevent the next one",
      },
      {
        icon: "prostate",
        title: "Prostate care",
        how: "For weak flow and broken sleep: tests first, then medicines or surgery matched to the cause.",
        gain: "Easier flow and fewer night-time trips",
      },
      {
        icon: "microscope",
        title: "Male fertility & varicocele",
        how: "Semen, hormone and scan results are read together to find the cause and treat it.",
        gain: "A clear plan for couples trying to conceive",
      },
    ],
  },
];

/** Who we care for. Arranged by person, so it never repeats the promises or the departments. */
export type FamilyCard = {
  title: string;
  body: string;
  image: string;
  size: [number, number];
  alt: string;
  ground: string;
  /** The photograph runs to its own right edge, so it must meet the panel's. */
  flush?: boolean;
  /** `treatment` must match a procedure name in content/departments.ts. */
  links: { label: string; dept: string; treatment: string }[];
};

export const family: FamilyCard[] = [
  {
    title: "Expecting mothers",
    body: "From the first check-up to holding your baby.",
    image: "/images/generated/family-mother.webp",
    size: [567, 1000],
    alt: "A smiling pregnant woman with her hands on her belly",
    ground: "linear-gradient(180deg, #fdeaf0 0%, #f4bccd 100%)",
    links: [
      { label: "Normal delivery", dept: "obstetrics-gynaecology", treatment: "Normal Delivery" },
      { label: "Caesarean section", dept: "obstetrics-gynaecology", treatment: "Caesarean Section" },
      { label: "High-risk pregnancy", dept: "obstetrics-gynaecology", treatment: "High-Risk Pregnancy Care" },
    ],
  },
  {
    title: "Women",
    body: "Unhurried answers, from first periods to menopause.",
    image: "/images/generated/family-woman.webp",
    size: [673, 1000],
    alt: "A confident woman in a plum kurta smiling",
    ground: "linear-gradient(180deg, #f5e9f8 0%, #d8b4e0 100%)",
    links: [
      { label: "Periods & PCOS", dept: "obstetrics-gynaecology", treatment: "PCOS Management" },
      { label: "Fibroids", dept: "obstetrics-gynaecology", treatment: "Myomectomy" },
      { label: "Menopause", dept: "obstetrics-gynaecology", treatment: "Menopause Care" },
    ],
  },
  {
    title: "Men",
    body: "Straightforward care, discussed in private.",
    image: "/images/generated/family-man.webp",
    size: [724, 1000],
    alt: "A relaxed man in a teal shirt smiling",
    ground: "linear-gradient(180deg, #e4f5f3 0%, #a3d8d2 100%)",
    links: [
      { label: "Kidney stones", dept: "urology", treatment: "Kidney Stone Treatment" },
      { label: "Prostate problems", dept: "urology", treatment: "Prostate Care" },
      { label: "Male fertility", dept: "urology", treatment: "Male Infertility Evaluation" },
    ],
  },
  {
    title: "Parents & grandparents",
    body: "Less pain, easier movement, better days.",
    image: "/images/generated/family-elders.webp",
    size: [781, 1000],
    alt: "A cheerful older couple standing close together",
    ground: "linear-gradient(180deg, #e8f1fb 0%, #adcdea 100%)",
    flush: true,
    links: [
      { label: "Joint pain & arthritis", dept: "orthopaedics", treatment: "Arthritis Management" },
      { label: "Varicose veins", dept: "varicose-veins", treatment: "Varicose Vein Surgery" },
      { label: "Hernia", dept: "general-surgery", treatment: "Hernia Repair" },
    ],
  },
];

export const secondOpinion = [
  { image: "/images/generated/opinion-share.webp", alt: "A patient photographing her medical reports with a phone at home", title: "Share your reports", body: "Send your symptoms, scans and recent test results to our front desk.", cta: "WhatsApp your reports", message: "Hello Prime Care, I would like a second opinion. I am sharing my reports here." },
  { image: "/images/generated/opinion-specialist.webp", alt: "A senior doctor explaining a knee X-ray to the same patient", title: "Meet the specialist", body: "The right consultant goes through your case and explains what they see, in plain language.", cta: "Ask for a consultation", message: "Hello Prime Care, I would like to meet a specialist for a second opinion." },
  { image: "/images/generated/opinion-decide.webp", alt: "The patient talking over her options with her husband, file in hand", title: "Decide in your own time", body: "Go ahead with surgery, wait, or try treatment without surgery. The choice stays with you.", cta: "Book an appointment", message: "Hello Prime Care, I would like to book an appointment." },
] as const;

/** Real, consented patient reviews only. The section stays hidden while this is empty. */
export const stories: { name: string; treatment: string; quote: string }[] = [];

/** Insurers and TPAs confirmed by the hospital. The logo rows stay hidden while this is empty. */
export const insurers: { name: string; logo: string }[] = [];

/** The patient's path through the hospital, told in photographs. */
export const careSteps = [
  { image: "/images/generated/care-welcome.webp", alt: "A receptionist guiding an elderly couple through their file", title: "A warm welcome", body: "Our front desk and nurses settle you in and explain what happens next." },
  { image: "/images/generated/care-nursing.webp", alt: "A nurse checking the drip of a smiling patient in bed", title: "Nurses close by", body: "Pain, meals, medicines, worries: someone is there to help." },
  { image: "/images/generated/care-recovery.webp", alt: "A physiotherapist supporting a patient with a walking frame", title: "Back on your feet", body: "Gentle support with your first steps, dressings and exercises after treatment." },
  { image: "/images/generated/care-home.webp", alt: "A smiling patient leaving in a wheelchair with a nurse and family", title: "Home with a plan", body: "You leave knowing your medicines, your review date and who to call." },
];

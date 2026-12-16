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

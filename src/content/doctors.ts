export type Doctor = {
  slug: string;
  name: string;
  shortName: string;
  initials: string;
  qualifications: string[];
  role: string;
  department: string; // department slug
  /** Drop a portrait into /public/images/doctors and set the path here. */
  photo?: string;
  intro: string;
  about: string[];
  brings: { title: string; body: string }[];
  focus: string[];
};

export const doctors: Doctor[] = [
  {
    slug: "dr-rekha-p",
    name: "Dr. Rekha P",
    shortName: "Dr. Rekha",
    initials: "RP",
    qualifications: ["MBBS", "MS (OBG)"],
    role: "Consultant Obstetrician & Gynaecologist",
    department: "obstetrics-gynaecology",
    intro:
      "Leads women's health at Prime Care, from a first period concern to pregnancy, delivery and the years around menopause.",
    about: [
      "Dr. Rekha P holds an MBBS and a Master of Surgery in Obstetrics & Gynaecology, the specialist qualification for pregnancy care, childbirth and the surgical treatment of conditions of the uterus and ovaries.",
      "At Prime Care, Dr. Rekha sees women of every age: teenagers with cycle concerns, couples planning a pregnancy, expectant mothers through all three trimesters, and women navigating menopause. Each consultation ends with a clear plan: what is happening, what the options are, and what happens next.",
    ],
    brings: [
      {
        title: "Pregnancy, planned visit by visit",
        body: "Antenatal care that follows mother and baby through every trimester, with closer monitoring when a pregnancy needs it.",
      },
      {
        title: "Surgical training in gynaecology",
        body: "An MS in OBG means the same specialist who diagnoses you can perform a caesarean, hysterectomy or cyst removal when surgery is right.",
      },
      {
        title: "Conversations women are comfortable having",
        body: "Periods, PCOS, fertility, menopause: unhurried consultations, explained in plain language, in a private setting.",
      },
    ],
    focus: [
      "Normal delivery",
      "Caesarean section",
      "High-risk pregnancy",
      "PCOS & irregular periods",
      "Fibroids & ovarian cysts",
      "Hysterectomy",
      "Menopause care",
      "Fertility evaluation",
      "Family planning",
    ],
  },
  {
    slug: "dr-pavan-chandhar-d",
    name: "Dr. Pavan Chandhar D",
    shortName: "Dr. Pavan",
    initials: "PC",
    qualifications: ["MBBS", "MS (General Surgery)"],
    role: "Consultant General & Laparoscopic Surgeon",
    department: "general-surgery",
    intro:
      "Leads the surgical team at Prime Care, treating hernia, gallbladder, piles, varicose veins and more with a clear plan from diagnosis to discharge.",
    about: [
      "Dr. Pavan Chandhar D holds an MBBS and a Master of Surgery in General Surgery, the specialist qualification for operating on the abdomen, digestive tract, skin and soft tissue, veins and more.",
      "Surgery is a big decision. Dr. Pavan's approach is to confirm the diagnosis, explain whether surgery is truly needed, walk you through the procedure, the expected hospital stay and the recovery, and then see you through follow-up until you are back to normal life.",
    ],
    brings: [
      {
        title: "Keyhole options where suitable",
        body: "Laparoscopic techniques for hernia, gallbladder and appendix surgery can mean smaller scars, less pain and a quicker return home.",
      },
      {
        title: "One surgeon, start to finish",
        body: "The consultant who examines you is the consultant who operates and who reviews your recovery.",
      },
      {
        title: "Everyday conditions taken seriously",
        body: "Piles, fissures, lumps and varicose veins are common and treatable. They get the same careful attention as major surgery.",
      },
    ],
    focus: [
      "Hernia repair",
      "Gallbladder stones",
      "Appendicitis",
      "Piles, fissure & fistula",
      "Varicose veins",
      "Lumps, lipoma & cysts",
      "Pilonidal sinus",
      "Diabetic foot & wound care",
      "Circumcision",
    ],
  },
];

export const getDoctor = (slug: string) => doctors.find((d) => d.slug === slug);

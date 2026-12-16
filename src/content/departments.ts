export type IconKey = "women" | "surgery" | "vein" | "bone" | "kidney";

export type Procedure = { name: string; blurb: string };

export type Department = {
  slug: string;
  name: string;
  short: string;
  icon: IconKey;
  image: string;
  imageAlt: string;
  /** Lead consultant slug, if a named doctor leads this department. */
  lead?: string;
  summary: string;
  intro: string;
  conditions: string[];
  procedures: Procedure[];
};

export const departments: Department[] = [
  {
    slug: "obstetrics-gynaecology",
    name: "Obstetrics & Gynaecology",
    short: "Women's Health",
    icon: "women",
    image: "/images/generated/technique-maternity.webp",
    imageAlt: "A nurse placing a newborn in the arms of a smiling mother",
    lead: "dr-rekha-p",
    summary: "Pregnancy, delivery and lifelong women's health, from adolescence to menopause.",
    intro:
      "Complete care for women at every stage of life. Antenatal check-ups, normal and caesarean delivery, high-risk pregnancy care and gynaecological surgery are all led by a specialist with an MS in Obstetrics & Gynaecology.",
    conditions: [
      "Irregular or painful periods",
      "PCOS / PCOD",
      "Period timing concerns",
      "White discharge & infections",
      "Fibroids",
      "Ovarian cysts",
      "Difficulty conceiving",
      "Menopause symptoms",
      "Pregnancy & post-delivery care",
    ],
    procedures: [
      { name: "Normal Delivery", blurb: "Supported natural birth with monitoring for mother and baby throughout labour." },
      { name: "Caesarean Section", blurb: "Planned or emergency C-section when it is the safest route for mother and baby." },
      { name: "High-Risk Pregnancy Care", blurb: "Closer monitoring for BP, sugar, thyroid, twins or previous complications." },
      { name: "Hysterectomy", blurb: "Removal of the uterus for fibroids, heavy bleeding or prolapse, open or laparoscopic." },
      { name: "Myomectomy", blurb: "Removal of fibroids while preserving the uterus." },
      { name: "Ovarian Cystectomy", blurb: "Removal of ovarian cysts with care to protect healthy ovarian tissue." },
      { name: "D&C / Hysteroscopy", blurb: "Diagnosis and treatment of abnormal bleeding from inside the uterus." },
      { name: "Tubectomy", blurb: "Permanent family-planning procedure, done as a short-stay surgery." },
      { name: "Menopause Care", blurb: "Relief for hot flushes, sleep, mood and bone health through the transition." },
      { name: "PCOS Management", blurb: "Cycle regulation, weight, skin and fertility concerns treated together." },
    ],
  },
  {
    slug: "general-surgery",
    name: "General & Laparoscopic Surgery",
    short: "Surgery",
    icon: "surgery",
    image: "/images/generated/technique-laparoscopy.webp",
    imageAlt: "A surgical team in blue gowns watching a monitor during keyhole surgery",
    lead: "dr-pavan-chandhar-d",
    summary: "Hernia, gallbladder, appendix, piles and more, with keyhole options where suitable.",
    intro:
      "Planned and emergency surgery for the abdomen, digestive tract, skin and soft tissue. Every patient gets a clear diagnosis, an honest view of whether surgery is needed, and a recovery plan before admission.",
    conditions: [
      "Hernia (inguinal, umbilical, incisional)",
      "Gallbladder stones",
      "Appendicitis",
      "Piles (haemorrhoids)",
      "Anal fissure & fistula",
      "Lumps, lipoma & cysts",
      "Pilonidal sinus",
      "Abscesses",
      "Non-healing wounds",
    ],
    procedures: [
      { name: "Hernia Repair", blurb: "Open or laparoscopic mesh repair for inguinal, umbilical and incisional hernia." },
      { name: "Gallbladder Removal", blurb: "Laparoscopic cholecystectomy for gallstones, typically a short hospital stay." },
      { name: "Appendectomy", blurb: "Removal of an inflamed appendix, often done by keyhole surgery." },
      { name: "Piles Treatment", blurb: "From medicines and banding to surgery, matched to the grade of piles." },
      { name: "Fissure Treatment", blurb: "Relief from painful fissures with medical care or a minor procedure." },
      { name: "Fistula Surgery", blurb: "Treatment of anal fistula aimed at healing while protecting continence." },
      { name: "Pilonidal Sinus", blurb: "Excision and wound care for a recurring sinus near the tailbone." },
      { name: "Lipoma & Cyst Excision", blurb: "Day-care removal of lumps under the skin." },
      { name: "Circumcision", blurb: "For phimosis and recurrent infection, a short day-care procedure." },
      { name: "Diabetic Foot & Wound Care", blurb: "Debridement, dressings and follow-up to help wounds heal." },
    ],
  },
  {
    slug: "varicose-veins",
    name: "Varicose Vein Clinic",
    short: "Vein Care",
    icon: "vein",
    image: "/images/generated/technique-daycare.webp",
    imageAlt: "A nurse handing a file to a patient who is ready to go home",
    lead: "dr-pavan-chandhar-d",
    summary: "Swollen, painful leg veins assessed and treated before they cause ulcers.",
    intro:
      "Varicose veins are more than a cosmetic concern. Heaviness, aching, itching, skin darkening and ulcers are all signs that veins need attention. Our surgical team assesses the veins and recommends the right treatment for each leg.",
    conditions: [
      "Bulging leg veins",
      "Leg heaviness & aching",
      "Night cramps",
      "Ankle swelling",
      "Skin darkening near ankles",
      "Venous ulcers",
    ],
    procedures: [
      { name: "Vein Assessment", blurb: "Clinical examination with Doppler studies to map the problem veins." },
      { name: "Compression Therapy", blurb: "Graded stockings and lifestyle care for early-stage veins." },
      { name: "Varicose Vein Surgery", blurb: "Treatment of faulty veins to relieve symptoms and prevent complications." },
      { name: "Venous Ulcer Care", blurb: "Wound care and treatment of the underlying vein problem so ulcers heal." },
    ],
  },
  {
    slug: "orthopaedics",
    name: "Orthopaedics",
    short: "Bones & Joints",
    icon: "bone",
    image: "/images/generated/care-recovery.webp",
    imageAlt: "A physiotherapist supporting a patient with a walking frame",
    summary: "Fractures, joint pain, back pain and sports injuries.",
    intro:
      "Diagnosis and treatment for bones, joints and muscles: fractures and injuries, arthritis, back and neck pain, and rehabilitation advice to get you moving again.",
    conditions: [
      "Fractures & dislocations",
      "Knee & joint pain",
      "Arthritis",
      "Back & neck pain",
      "Sports & ligament injuries",
      "Frozen shoulder",
    ],
    procedures: [
      { name: "Fracture Care", blurb: "Assessment, plaster and fixation of broken bones." },
      { name: "Arthritis Management", blurb: "Medicines, injections and exercise plans for painful joints." },
      { name: "Spine & Back Pain Care", blurb: "Evaluation of back and neck pain and a plan to relieve it." },
      { name: "Sports Injury Care", blurb: "Ligament, tendon and muscle injuries treated and rehabilitated." },
    ],
  },
  {
    slug: "urology",
    name: "Urology & Andrology",
    short: "Urology & Men's Health",
    icon: "kidney",
    image: "/images/generated/technique-urology.webp",
    imageAlt: "A technician performing a kidney ultrasound on a patient",
    lead: "dr-vinay-bharadwaj",
    summary: "Kidney stones, prostate and urinary problems, and men's reproductive health.",
    intro:
      "Care for the kidneys, bladder, prostate and urinary tract, together with andrology: men's fertility, sexual and hormonal health. Led by a consultant urologist and andrologist, with private consultations and a clear plan for every patient.",
    conditions: [
      "Kidney & ureteric stones",
      "Prostate enlargement",
      "Urinary tract infections",
      "Burning or frequent urination",
      "Blood in urine",
      "Urinary incontinence",
      "Male infertility",
      "Erectile dysfunction",
      "Swelling in the scrotum",
    ],
    procedures: [
      { name: "Kidney Stone Treatment", blurb: "Medical expulsion or removal of stones depending on size and position." },
      { name: "Prostate Care", blurb: "Evaluation and treatment of an enlarged prostate." },
      { name: "UTI Management", blurb: "Diagnosis and treatment of recurring urinary infections." },
      { name: "Incontinence Care", blurb: "Assessment and treatment for bladder control problems." },
      { name: "Male Infertility Evaluation", blurb: "Assessment of sperm, hormone and anatomical causes, with a treatment plan." },
      { name: "Erectile Dysfunction Care", blurb: "Confidential evaluation and treatment of the underlying causes." },
      { name: "Varicocele Treatment", blurb: "Treatment of enlarged scrotal veins linked to pain or reduced fertility." },
      { name: "Hydrocele Surgery", blurb: "Removal of fluid collection around the testis, usually a short-stay procedure." },
    ],
  },
];

export const getDepartment = (slug: string) => departments.find((d) => d.slug === slug);

/** Transparent 3D illustration for a department. */
export const departmentArt = (slug: string) => `/images/generated/dept-${slug}.webp`;

/** Link to one treatment on its department page. */
export const treatmentId = (name: string) =>
  name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
export const treatmentHref = (dept: string, name: string) => `/departments/${dept}#${treatmentId(name)}`;

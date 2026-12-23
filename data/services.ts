// src/data/services.ts
export interface ServiceItem {
  title: string;
  summary: string;
  details?: string[];
}

export interface ServiceCategoryData {
  id: "radiology" | "cardiac-neuro" | "laboratory";
  title: string;
  subtitle: string;
  items: ServiceItem[];
}

export const serviceCategories: ServiceCategoryData[] = [
  {
    id: "radiology",
    title: "Radiology and Imaging Services",
    subtitle: "Digital radiography, specialised contrast studies, and ultrasound examinations.",
    items: [
      { title: "Digital X-rays (Head-to-toe)", summary: "Digital radiographic imaging across anatomical regions." },
      {
        title: "Special X-ray Examinations",
        summary: "Targeted contrast and fluoroscopic-style studies requested by referring clinicians.",
        details: [
          "HSG (Fallopian Tube Examination)",
          "IVU (Kidney, Ureter and Bladder Examination)",
          "Barium Studies (Intestinal Examination)",
          "Sinus Examination",
        ],
      },
      {
        title: "3D Ultrasound",
        summary: "Three-dimensional sonographic imaging for anatomical clarity.",
        details: ["Routine examinations", "Pregnancy monitoring", "Fibroid assessment", "Other pelvic examinations"],
      },
      {
        title: "Small Parts Ultrasound",
        summary: "High-frequency superficial tissue imaging.",
        details: ["Scrotal examinations", "Thyroid examinations", "Breast examinations", "Eye examinations"],
      },
      {
        title: "Transvaginal Ultrasound (TVS)",
        summary: "Focused internal pelvic sonography.",
        details: ["Ovulation monitoring", "Gynaecological examinations"],
      },
      { title: "Echocardiography", summary: "Ultrasound assessment of heart chambers, valves, and blood flow." },
      { title: "Doppler Studies", summary: "Non-invasive evaluation of vascular circulation." },
    ],
  },
  {
    id: "cardiac-neuro",
    title: "Cardiac and Neurological Services",
    subtitle: "Non-invasive electrical recording studies to support clinician evaluation.",
    items: [
      {
        title: "ECG (Electrocardiography)",
        summary: "Records the electrical activity of the heart over a brief resting period using surface electrodes.",
      },
      {
        title: "EEG (Electroencephalography)",
        summary: "Measures electrical patterns across the scalp to assist clinicians evaluating brain activity.",
      },
    ],
  },
  {
    id: "laboratory",
    title: "Laboratory Services",
    subtitle: "Specimen analysis, hormonal profiles, microbiology, and screening panels.",
    items: [
      { title: "Haematology Laboratory", summary: "Cellular blood evaluations and related haematological workups." },
      { title: "Chemistry Laboratory", summary: "Biochemical panels measuring metabolic and organ markers." },
      {
        title: "Hormonal Tests",
        summary: "Endocrine assays ordered by healthcare providers.",
        details: ["PSA", "Thyroid Function Tests", "Male Hormone Profiles", "Female Hormone Profiles"],
      },
      {
        title: "Microbiology",
        summary: "Targeted specimen investigation for infectious agents.",
        details: ["Semen Analysis", "Culture Tests"],
      },
      { title: "Viral Screening and Testing", summary: "Laboratory viral screening investigations as requested." },
      { title: "Marriage Compatibility Tests", summary: "Pre-marital screening panels arranged with the centre." },
      { title: "Student Medical Screening", summary: "Admissions and academic health check panels." },
      { title: "Workers' Medical Screening", summary: "Occupational health screening for organisations and staff." },
      { title: "Immigration Medical Screening", summary: "Structured screening support where required." },
      { title: "Physical Fitness Medical Screening", summary: "Baseline diagnostic checks for general fitness goals." },
    ],
  },
];

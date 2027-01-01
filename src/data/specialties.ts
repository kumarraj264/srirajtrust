export interface Specialty {
  id: string;
  name: string;
  flagshipTitle?: string;
  isFlagship?: boolean;
  category: "Surgical" | "Medical" | "Critical & Trauma" | "Diagnostics & Rehab";
  shortSummary: string;
  summary: string;
  highlights: string[];
  image: string;
  fallback: string;
  iconName:
    | "Scissors"
    | "Activity"
    | "Eye"
    | "Smile"
    | "Baby"
    | "Sparkles"
    | "Bone"
    | "Brain"
    | "ShieldAlert"
    | "HeartPulse"
    | "Accessibility"
    | "Droplets"
    | "Stethoscope"
    | "Cross";
}

export const SPECIALTIES: Specialty[] = [
  {
    id: "general-surgery",
    name: "General Surgery",
    flagshipTitle: "General & Laparoscopic Surgery",
    isFlagship: true,
    category: "Surgical",
    shortSummary:
      "Abdominal, hernia, gallbladder, and minimally invasive surgical care.",
    summary:
      "Comprehensive surgical evaluation and procedures for abdominal, soft-tissue, hernia, and emergency surgical conditions.",
    highlights: ["Hernia & Appendix Care", "Thyroid & Breast Surgery", "Post-Op Monitoring"],
    image: "/images/departments/GENERAL-SURGERY.webp",
    fallback: "/images/emergency-wing.webp",
    iconName: "Scissors",
  },
  {
    id: "laparoscopic-surgery",
    name: "Laparoscopic Surgery",
    category: "Surgical",
    shortSummary:
      "Keyhole gallbladder, appendix, and diagnostic procedures with faster recovery.",
    summary:
      "Minimally invasive keyhole surgeries designed for smaller incisions, reduced pain, and faster hospital discharge.",
    highlights: ["Gallbladder (Cholecystectomy)", "Laparoscopic Appendectomy", "Diagnostic Laparoscopy"],
    image: "/images/departments/laproscopic.jpeg",
    fallback: "/images/emergency-wing.webp",
    iconName: "Activity",
  },
  {
    id: "ophthalmology",
    name: "Ophthalmology",
    category: "Surgical",
    shortSummary:
      "Vision screening, cataract surgery, glaucoma, and ocular trauma care.",
    summary:
      "Complete eye care including vision screening, cataract evaluation, glaucoma management, and ocular infection treatment.",
    highlights: ["Cataract & Vision Care", "Glaucoma Screening", "Eye Trauma Management"],
    image: "/images/departments/OPTHAMOLOGY.webp",
    fallback: "/images/skills-lab.webp",
    iconName: "Eye",
  },
  {
    id: "dental",
    name: "Dental",
    category: "Surgical",
    shortSummary:
      "Root canal treatment, painless extractions, scaling, and oral surgery.",
    summary:
      "Preventive, restorative, and surgical dental care for painless extractions, root canals, and oral hygiene.",
    highlights: ["Root Canal Treatment", "Scaling & Restorations", "Oral & Maxillofacial Care"],
    image: "/images/departments/DENTAL.webp",
    fallback: "/images/skills-lab.webp",
    iconName: "Smile",
  },
  {
    id: "obstetrics-gynaecology",
    name: "Obstetrics & Gynaecology",
    category: "Medical",
    shortSummary:
      "Antenatal care, normal and cesarean deliveries, and women's health.",
    summary:
      "Dedicated women's healthcare covering antenatal checkups, high-risk pregnancy support, normal/cesarean deliveries, and gynecological care.",
    highlights: ["Antenatal & Delivery Care", "PCOS & Hormonal Care", "Gynecological Surgeries"],
    image: "/images/departments/OBSTETRICS-GYNAECOLOGY.webp",
    fallback: "/images/emergency-wing.webp",
    iconName: "Baby",
  },
  {
    id: "dermatology",
    name: "Dermatology",
    category: "Medical",
    shortSummary:
      "Clinical care for skin allergies, infections, hair, and nail disorders.",
    summary:
      "Clinical diagnosis and treatment for acute and chronic skin, hair, and nail disorders for patients of all ages.",
    highlights: ["Eczema & Allergy Care", "Fungal & Bacterial Infections", "Hair & Scalp Disorders"],
    image: "/images/departments/Dermatology-1.webp",
    fallback: "/images/skills-lab.webp",
    iconName: "Sparkles",
  },
  {
    id: "orthopedics",
    name: "Orthopedics",
    category: "Critical & Trauma",
    shortSummary:
      "Fracture fixation, joint care, arthritis, and spine injury management.",
    summary:
      "Specialized bone, joint, and spine care including fracture fixation, arthritis management, and sports injury rehabilitation.",
    highlights: ["Fracture & Trauma Fixation", "Joint & Arthritis Care", "Spine & Back Pain"],
    image: "/images/departments/Orthopedics-750x604.webp",
    fallback: "/images/emergency-wing.webp",
    iconName: "Bone",
  },
  {
    id: "neurology",
    name: "Neurology",
    category: "Medical",
    shortSummary:
      "Diagnosis and management of stroke, epilepsy, migraine, and neuropathy.",
    summary:
      "Evaluation and management of stroke, epilepsy, migraine, neuropathy, and other neurological conditions.",
    highlights: ["Stroke & Paralysis Care", "Seizure & Epilepsy Clinic", "Headache & Neuropathy"],
    image: "/images/departments/Neurology-750x604.webp",
    fallback: "/images/skills-lab.webp",
    iconName: "Brain",
  },
  {
    id: "polytrauma",
    name: "Polytrauma",
    flagshipTitle: "Trauma & Emergency",
    isFlagship: true,
    category: "Critical & Trauma",
    shortSummary:
      "24/7 accident resuscitation, multi-organ stabilization, and ICU support.",
    summary:
      "Coordinated multi-organ emergency stabilization for severe accident and trauma victims with 24/7 surgical readiness.",
    highlights: ["24/7 Trauma Resuscitation", "Multi-Specialty Stabilization", "ICU & Ventilator Support"],
    image: "/images/departments/Polytrauma-900x604.webp",
    fallback: "/images/emergency-wing.webp",
    iconName: "ShieldAlert",
  },
  {
    id: "medicine",
    name: "General Medicine",
    category: "Medical",
    shortSummary:
      "Diabetes, hypertension, fever, and acute adult medical management.",
    summary:
      "Primary and inpatient adult medicine for diabetes, hypertension, infectious diseases, fever, and chronic illnesses.",
    highlights: ["Diabetes & Hypertension", "Fever & Infectious Diseases", "Preventive Health Checkups"],
    image: "/images/departments/medicine.webp",
    fallback: "/images/campus-main.webp",
    iconName: "HeartPulse",
  },
  {
    id: "physiotherapy",
    name: "Physiotherapy",
    category: "Diagnostics & Rehab",
    shortSummary:
      "Post-fracture, stroke, and orthopedic mobility rehabilitation therapy.",
    summary:
      "Personalized physical therapy and post-surgical rehabilitation to restore mobility, strength, and pain-free movement.",
    highlights: ["Post-Fracture Rehab", "Stroke Mobility Therapy", "Back & Neck Pain Relief"],
    image: "/images/departments/Physiotherapy.webp",
    fallback: "/images/skills-lab.webp",
    iconName: "Accessibility",
  },
  {
    id: "urology",
    name: "Urology",
    category: "Surgical",
    shortSummary:
      "Kidney stone treatment, prostate health, and urinary tract surgery.",
    summary:
      "Diagnosis and surgical/medical treatment for kidney stones, urinary tract infections, prostate enlargement, and urological health.",
    highlights: ["Kidney Stone Care", "Prostate & Bladder Health", "UTI Management"],
    image: "/images/departments/Urology.webp",
    fallback: "/images/emergency-wing.webp",
    iconName: "Droplets",
  },
  {
    id: "gastroenterology",
    name: "Gastroenterology",
    category: "Medical",
    shortSummary:
      "Digestive, liver, jaundice, acidity, and abdominal disorder care.",
    summary:
      "Expert care for digestive, liver, and pancreatic conditions including acidity, ulcers, jaundice, and abdominal pain.",
    highlights: ["Liver & Jaundice Care", "Acidity & Ulcer Treatment", "Digestive Health"],
    image: "/images/departments/Gastroenterology.webp",
    fallback: "/images/campus-main.webp",
    iconName: "Stethoscope",
  },
  {
    id: "anorectal-surgery",
    name: "Anorectal Surgery",
    category: "Surgical",
    shortSummary:
      "Confidential surgical and non-surgical care for piles, fissures, and fistulas.",
    summary:
      "Specialized, confidential surgical and non-surgical care for piles (hemorrhoids), fissures, and fistulas.",
    highlights: ["Piles & Fissure Care", "Fistula Management", "Minimally Invasive Options"],
    image: "/images/uploads/Image_20230102_0028.webp",
    fallback: "/images/emergency-wing.webp",
    iconName: "Cross",
  },
];

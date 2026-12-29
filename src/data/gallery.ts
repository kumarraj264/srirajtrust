export interface GalleryItem {
  id: string;
  type: "photos" | "videos" | "news";
  title: string;
  category: string;
  date: string;
  description: string;
  durationOrSource?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "photo-hospital-facade",
    type: "photos",
    title: "Hospital Main Campus — Mithapur, Patna",
    category: "Infrastructure",
    date: "Campus Overview",
    description:
      "Accessible main entrance and patient reception area located near Jakkanpur Police Station, Mithapur.",
  },
  {
    id: "photo-emergency-icu",
    type: "photos",
    title: "24/7 Emergency & Trauma Stabilization Bay",
    category: "Critical Care",
    date: "Clinical Facilities",
    description:
      "Equipped with cardiac monitors, oxygen supply, and round-the-clock emergency medical officers.",
  },
  {
    id: "photo-operation-theatre",
    type: "photos",
    title: "Modern Modular Operation Theatre",
    category: "Surgical Unit",
    date: "Clinical Facilities",
    description:
      "Sterile surgical suite supporting general, laparoscopic, orthopedic, and obstetric procedures.",
  },
  {
    id: "photo-diagnostic-lab",
    type: "photos",
    title: "In-House Pathology & Diagnostic Laboratory",
    category: "Diagnostics",
    date: "Clinical Facilities",
    description:
      "Automated hematology and biochemistry analyzers for rapid, accurate patient test reports.",
  },
  {
    id: "photo-health-camp",
    type: "photos",
    title: "Free Community Health & Eye Screening Camp",
    category: "Community Outreach",
    date: "Charitable Trust Initiative",
    description:
      "Regular health checkup camps organized by Sri Raj Aspatal Educational Welfare And Charitable Trust.",
  },
  {
    id: "photo-nursing-care",
    type: "photos",
    title: "Dedicated Inpatient Wards & Nursing Care",
    category: "Patient Care",
    date: "Clinical Facilities",
    description:
      "Clean, well-ventilated general and private wards supported by trained nursing staff.",
  },
  {
    id: "video-hospital-tour",
    type: "videos",
    title: "Inside Sri Raj Trust Hospital: 24/7 Emergency & OPD Tour",
    category: "Hospital Walkthrough",
    date: "Featured",
    durationOrSource: "03:45 • Patient Guide",
    description:
      "A guided overview of our reception, emergency triage, diagnostic lab, and multispecialty OPD wings in Mithapur, Patna.",
  },
  {
    id: "video-trauma-readiness",
    type: "videos",
    title: "Polytrauma & Accident Care: Golden Hour Response",
    category: "Patient Education",
    date: "Clinical Awareness",
    durationOrSource: "04:20 • Orthopedics & Trauma",
    description:
      "How our 24/7 trauma team coordinates rapid stabilization, imaging, and surgical care for accident victims.",
  },
  {
    id: "video-laparoscopy-awareness",
    type: "videos",
    title: "Benefits of Minimally Invasive Laparoscopic Surgery",
    category: "Surgical Awareness",
    date: "Doctor Talk",
    durationOrSource: "05:10 • General Surgery",
    description:
      "Understanding shorter hospital stays, smaller incisions, and quicker recovery with modern laparoscopy.",
  },
  {
    id: "news-charitable-camp",
    type: "news",
    title: "Charitable Trust Conducts Multispecialty Health Camp in Mithapur",
    category: "Community News",
    date: "2026 Outreach",
    durationOrSource: "Trust Bulletin",
    description:
      "Over 300 local residents received free blood pressure, diabetes, and ophthalmic consultations from our specialist team.",
  },
  {
    id: "news-24x7-trauma",
    type: "news",
    title: "Expanded 24/7 Trauma & Diagnostic Wing Now Operational",
    category: "Hospital Update",
    date: "2026 Announcement",
    durationOrSource: "Patna Desk",
    description:
      "New round-the-clock trauma triage beds and faster in-house lab turnaround strengthen emergency response in central Patna.",
  },
];

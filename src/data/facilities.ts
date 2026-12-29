export interface Facility {
  id: string;
  title: string;
  description: string;
  iconName:
    | "Stethoscope"
    | "Siren"
    | "Clock"
    | "Ambulance"
    | "FlaskConical"
    | "Syringe";
  badge?: string;
}

export const FACILITIES: Facility[] = [
  {
    id: "professional-doctors",
    title: "Professional Doctors",
    description:
      "Experienced, compassionate specialists dedicated to accurate diagnosis, ethical treatment, and patient recovery.",
    iconName: "Stethoscope",
    badge: "Multispecialty Team",
  },
  {
    id: "emergency-care",
    title: "Emergency Care",
    description:
      "Rapid-response emergency and critical care unit equipped to handle acute medical and surgical emergencies.",
    iconName: "Siren",
    badge: "Immediate Triage",
  },
  {
    id: "24-hours-service",
    title: "24 Hours Service",
    description:
      "Round-the-clock nursing, ICU monitoring, and duty doctors ensuring help is always at hand, day or night.",
    iconName: "Clock",
    badge: "24/7 Open",
  },
  {
    id: "trauma-and-accident",
    title: "Trauma & Accident",
    description:
      "Specialized polytrauma, fracture management, and emergency surgical stabilization for road and industrial accidents.",
    iconName: "Ambulance",
    badge: "Trauma Unit",
  },
  {
    id: "laboratory-services",
    title: "Laboratory Services",
    description:
      "In-house pathology, biochemistry, and diagnostic testing delivering timely, reliable reports for clinical decisions.",
    iconName: "FlaskConical",
    badge: "In-House Diagnostics",
  },
  {
    id: "vaccinations-pharmacy",
    title: "Vaccinations & Pharmacy",
    description:
      "24-hour hospital pharmacy with genuine medicines and a dedicated immunization corner for children and adults.",
    iconName: "Syringe",
    badge: "Genuine Medicines",
  },
];

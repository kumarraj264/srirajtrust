export interface Doctor {
  id: string;
  name: string;
  role: string;
  department: string;
  qualification: string;
  experience: string;
  opdTimings: string;
  bio: string;
  isDirector?: boolean;
}

export const DOCTORS: Doctor[] = [
  {
    id: "dr-np-priyedershy",
    name: "Dr. N.P. Priyedershy",
    role: "Director & Senior Physician",
    department: "General Medicine",
    qualification: "MBBS, Senior Medical Administrator",
    experience: "35+ Years",
    opdTimings: "Mon – Sat: 10:00 AM – 2:00 PM, 5:00 PM – 7:30 PM",
    bio: "Director of Sri Raj Trust Hospital, guiding clinical excellence and compassionate community healthcare in Patna since 1985.",
    isDirector: true,
  },
  {
    id: "dr-nk-mehta",
    name: "Dr. N.K. Mehta",
    role: "Senior General & Laparoscopic Surgeon",
    department: "General Surgery",
    qualification: "MBBS, MS (General Surgery)",
    experience: "20+ Years",
    opdTimings: "Mon – Sat: 10:30 AM – 2:00 PM",
    bio: "Specializes in general, abdominal, and minimally invasive laparoscopic procedures with a focus on safe recovery.",
  },
  {
    id: "dr-bimmi-kumari",
    name: "Dr. Bimmi Kumari",
    role: "Consultant Obstetrician & Gynaecologist",
    department: "Obstetrics & Gynaecology",
    qualification: "MBBS, MS / DGO (OBG)",
    experience: "15+ Years",
    opdTimings: "Mon – Sat: 11:00 AM – 3:00 PM",
    bio: "Dedicated to maternal health, high-risk pregnancy management, painless labor support, and women's wellness.",
  },
  {
    id: "dr-sk-tiwari",
    name: "Dr. S.K. Tiwari",
    role: "Consultant Orthopedic & Trauma Surgeon",
    department: "Orthopedics",
    qualification: "MBBS, MS (Orthopedics)",
    experience: "18+ Years",
    opdTimings: "Mon – Sat: 10:00 AM – 1:30 PM, 6:00 PM – 8:00 PM",
    bio: "Experienced in complex fracture fixation, polytrauma stabilization, joint replacement, and arthritis care.",
  },
  {
    id: "dr-sanjay-kumar",
    name: "Dr. Sanjay Kumar",
    role: "Consultant Physician & Critical Care",
    department: "General Medicine",
    qualification: "MBBS, MD (Internal Medicine)",
    experience: "16+ Years",
    opdTimings: "Mon – Sat: 9:30 AM – 1:30 PM, 5:30 PM – 8:00 PM",
    bio: "Manages diabetes, hypertension, acute infections, respiratory illnesses, and ICU critical care patients.",
  },
  {
    id: "dr-vijay-kumar",
    name: "Dr. Vijay Kumar",
    role: "Consultant Neurologist",
    department: "Neurology",
    qualification: "MBBS, MD, DM (Neurology)",
    experience: "12+ Years",
    opdTimings: "Tue, Thu, Sat: 4:00 PM – 7:00 PM",
    bio: "Provides specialized evaluation and treatment for stroke, epilepsy, migraine, and neuromuscular disorders.",
  },
  {
    id: "dr-pankaj-kumar",
    name: "Dr. Pankaj Kumar",
    role: "Consultant Ophthalmologist",
    department: "Ophthalmology",
    qualification: "MBBS, MS (Ophthalmology)",
    experience: "14+ Years",
    opdTimings: "Mon – Sat: 10:00 AM – 2:00 PM",
    bio: "Offers comprehensive eye checkups, cataract surgery, glaucoma screening, and emergency eye trauma care.",
  },
  {
    id: "dr-anorectal-urology",
    name: "Dr. R.K. Sinha",
    role: "Consultant Urologist & Anorectal Surgeon",
    department: "Urology",
    qualification: "MBBS, MS, MCh (Urology)",
    experience: "14+ Years",
    opdTimings: "Mon, Wed, Fri: 5:00 PM – 8:00 PM",
    bio: "Specializes in kidney stone management, prostate care, and minimally invasive anorectal procedures.",
  },
];

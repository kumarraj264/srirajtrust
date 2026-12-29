export interface Testimonial {
  id: string;
  patientName: string;
  location: string;
  department: string;
  quote: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "rajesh-kumar",
    patientName: "Rajesh Kumar",
    location: "Patna",
    department: "Emergency & General Medicine",
    quote:
      "The doctors and nursing staff at Sri Raj Trust Hospital attended to my father immediately during a late-night emergency. Their calm professionalism and transparent care gave our family immense relief.",
  },
  {
    id: "surjit-singh",
    patientName: "Surjit Singh",
    location: "Hajipur",
    department: "Orthopedics & Trauma",
    quote:
      "After a road accident, we brought my brother here for fracture surgery. From emergency stabilization to physiotherapy follow-ups, the entire team was supportive and affordable.",
  },
  {
    id: "lokesh-paswan",
    patientName: "Lokesh Paswan",
    location: "Patna City",
    department: "Laparoscopic Surgery",
    quote:
      "Clean wards, prompt diagnostic lab reports, and experienced surgeons. My laparoscopic procedure went smoothly and I was back on my feet much faster than expected.",
  },
  {
    id: "sunil-kumar",
    patientName: "Sunil Kumar",
    location: "Bihta",
    department: "Obstetrics & Gynaecology",
    quote:
      "We have trusted Sri Raj Trust Hospital for our family's healthcare for years. The maternity care and 24-hour pharmacy availability make every visit reassuring.",
  },
];

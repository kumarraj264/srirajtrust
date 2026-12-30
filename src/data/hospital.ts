export const HOSPITAL_INFO = {
  name: "Sri Raj Trust Hospital",
  legalTrustName: "Sri Raj Aspatal Educational Welfare And Charitable Trust",
  tagline: "Guiding Light of Compassionate Healthcare",
  subtitle: "Patna's Trusted Multispecialty Hospital",
  establishedYear: 1985,
  instituteEstablishedYear: 2013,
  domain: "https://srirajtrusthospital.com",
  email: "srthospital@gmail.com",
  phones: [
    {
      label: "24/7 Emergency & Reception",
      display: "+91 91555 58888",
      raw: "9155558888",
      href: "tel:+919155558888",
    },
    {
      label: "OPD & Appointment Desk",
      display: "+91 91624 13233",
      raw: "9162413233",
      href: "tel:+919162413233",
    },
  ],
  whatsappNumber: "919155558888",
  address: {
    line1: "Bangali Tola Bus Stand Rd, Near Jakkanpur Police Station",
    line2: "Ram Nagar, Mithapur Farm Area, Mithapur",
    city: "Patna",
    state: "Bihar",
    postalCode: "800001",
    country: "India",
    full: "Bangali Tola Bus Stand Rd, Near Jakkanpur Police Station, Ram Nagar, Mithapur Farm Area, Mithapur, Patna, Bihar 800001",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Sri+Raj+Trust+Hospital,+Mithapur,+Patna,+Bihar+800001&t=&z=16&ie=UTF8&iwloc=&output=embed",
    mapDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Sri+Raj+Trust+Hospital+Mithapur+Patna+Bihar+800001",
  },
  hours: {
    emergency: "Open 24 Hours (365 Days)",
    opd: "Mon – Sat: 9:00 AM – 8:00 PM | Sun: Emergency & Select OPD",
  },
  director: {
    name: "Dr. N.P. Priyedershy",
    title: "Director & Chief Medical Administrator",
    bio: "Leading Sri Raj Trust Hospital's mission of accessible, ethical, and compassionate multispecialty healthcare for Patna and surrounding districts since 1985.",
  },
  management: {
    name: "Dr. Pushpa Priyedershy",
    title: "Management & Academic Administration",
  },
  groupInstitutions: [
    {
      name: "Sri Raj Nursing Training Institute",
      url: "https://srirajnursing.com/",
      description: "Dedicated nursing education and clinical training institute.",
    },
    {
      name: "Sri Raj Paramedical Institute",
      url: "https://www.biharparamedicals.com/",
      description: "Paramedical diploma and allied health sciences programs.",
    },
  ],
  socialLinks: [
    { name: "Facebook", href: "https://www.facebook.com/SriRajTrustHospital" },
  ],
} as const;

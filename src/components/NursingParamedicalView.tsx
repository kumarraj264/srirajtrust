"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Phone,
  BedDouble,
  Hospital,
  GraduationCap,
  CreditCard,
  Users,
  ArrowRight,
  Clock,
  Award,
  BookOpenCheck,
  X,
} from "lucide-react";
import { AnimatedFeatureCard } from "@/components/ui/feature-card-1";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { TestimonialsSection } from "@/components/ui/testimonials-with-marquee";

const ALL_COURSE_OPTIONS = [
  "GNM (General Nursing & Midwifery)",
  "ANM (Auxiliary Nurse Midwifery)",
  "B.Sc. Nursing",
  "BMLT (Bachelor in Medical Lab. Technology)",
  "BPT (Bachelor in Physiotherapy Technology)",
  "BRIT (Bachelor in Radiology & Imaging Technology)",
  "BHM (Bachelor of Hospital Management)",
  "BOPT (Bachelor of Occupational Therapy)",
  "BOTT (Bachelor in Operation Technology)",
  "DMLT (Diploma in Medical Laboratory Technology)",
  "DOTA (Diploma in Operation Theatre Assistant)",
  "DPT (Diploma in Physiotherapy Technology)",
  "DMRT (Diploma in Radiology & Imaging / X-Ray)",
  "DSI (Diploma in Sanitary Inspector)",
  "CMD (Certificate in Medical Dresser)",
] as const;

type CourseOption = (typeof ALL_COURSE_OPTIONS)[number];

interface ProgramItem {
  duration: string;
  affiliation: string;
  eligibility: string;
  title: string;
  optionValue: CourseOption;
  desc: string;
  image: string;
}

const NURSING_PROGRAMS: ProgramItem[] = [
  {
    duration: "3 Years",
    affiliation: "Bihar Nursing Council",
    eligibility: "10+2 (40% aggregate)",
    title: "GNM (General Nursing & Midwifery)",
    optionValue: "GNM (General Nursing & Midwifery)",
    desc: "Includes ICU, maternity, and surgical ward rotations inside our 24/7 hospital.",
    image: "/images/courses/gnm-nursing.jpg",
  },
  {
    duration: "2 Years",
    affiliation: "Bihar Nursing Council",
    eligibility: "10+2 (Any Stream)",
    title: "ANM (Auxiliary Nurse Midwifery)",
    optionValue: "ANM (Auxiliary Nurse Midwifery)",
    desc: "Maternal-child health, immunization, and community clinics with ward practice.",
    image: "/images/courses/anm-nursing.webp",
  },
  {
    duration: "4 Years",
    affiliation: "Degree Program",
    eligibility: "10+2 Science (PCB)",
    title: "B.Sc. Nursing",
    optionValue: "B.Sc. Nursing",
    desc: "Undergraduate nursing degree with supervised hospital clinical training.",
    image: "/images/courses/bsc-nursing.jpg",
  },
];

const PARAMEDICAL_DEGREE_PROGRAMS: ProgramItem[] = [
  {
    duration: "Degree",
    affiliation: "AKU Affiliated",
    eligibility: "10+2 Science (PCB / PCM)",
    title: "Bachelor in Medical Lab. Technology (BMLT)",
    optionValue: "BMLT (Bachelor in Medical Lab. Technology)",
    desc: "Clinical pathology, hematology, microbiology, and biochemistry training.",
    image: "/images/courses/Bachelor-in-Medical-Lab.-Technology-BMLT.webp",
  },
  {
    duration: "Degree",
    affiliation: "AKU / Rehab",
    eligibility: "10+2 Science (PCB)",
    title: "Bachelor in Physiotherapy Technology (BPT)",
    optionValue: "BPT (Bachelor in Physiotherapy Technology)",
    desc: "Orthopedic, neurological, and post-surgical physical rehabilitation.",
    image: "/images/courses/Bachelor-in-Physiotherapy-Technology-DPT.webp",
  },
  {
    duration: "Degree",
    affiliation: "Imaging Sciences",
    eligibility: "10+2 Science (PCB / PCM)",
    title: "Bachelor in Radiology & Imaging Technology (BRIT)",
    optionValue: "BRIT (Bachelor in Radiology & Imaging Technology)",
    desc: "Diagnostic radiography, X-Ray, and medical imaging workflows.",
    image: "/images/courses/Bachelor-in-Radiology-and-Imaging-Technology-BRIT.webp",
  },
  {
    duration: "Degree",
    affiliation: "Hospital Management",
    eligibility: "10+2 (Any Stream)",
    title: "Bachelor of Hospital Management (BHM)",
    optionValue: "BHM (Bachelor of Hospital Management)",
    desc: "Hospital operations, patient administration, and healthcare management.",
    image: "/images/courses/Bachelor-of-Hospital-Management-BHM.webp",
  },
  {
    duration: "Degree",
    affiliation: "Rehabilitation Therapy",
    eligibility: "10+2 Science (PCB)",
    title: "Bachelor of Occupational Therapy (BOPT)",
    optionValue: "BOPT (Bachelor of Occupational Therapy)",
    desc: "Therapeutic rehabilitation for daily living and functional recovery.",
    image: "/images/courses/Bachelor-of-Occupational-Therapy-BOPT.webp",
  },
  {
    duration: "4 Years",
    affiliation: "Degree • Surgical OT",
    eligibility: "10+2 Science (PCB / PCM)",
    title: "Bachelor in Operation Technology (BOTT)",
    optionValue: "BOTT (Bachelor in Operation Technology)",
    desc: "4-year undergraduate degree covering operation theatre management, surgical instrumentation, sterilization, and anaesthesia assistance.",
    image: "/images/emergency-wing.webp",
  },
];

const PARAMEDICAL_DIPLOMA_PROGRAMS: ProgramItem[] = [
  {
    duration: "Diploma",
    affiliation: "Diagnostic Lab",
    eligibility: "10+2 Science",
    title: "Diploma in Medical Laboratory Technology (DMLT)",
    optionValue: "DMLT (Diploma in Medical Laboratory Technology)",
    desc: "Practical hematology and diagnostic sample analysis in hospital labs.",
    image: "/images/courses/dmlt.webp",
  },
  {
    duration: "Diploma",
    affiliation: "Surgical OT",
    eligibility: "10+2 Science",
    title: "Diploma in Operation Theatre Assistant (DOTA)",
    optionValue: "DOTA (Diploma in Operation Theatre Assistant)",
    desc: "OT preparation, instrument sterilization, and surgical assistance.",
    image: "/images/courses/Diploma-in-Operation-Theatre-Assistant-DOTA.webp",
  },
  {
    duration: "Diploma",
    affiliation: "Physiotherapy",
    eligibility: "10+2 Science",
    title: "Diploma in Physiotherapy Technology (DPT)",
    optionValue: "DPT (Diploma in Physiotherapy Technology)",
    desc: "Electrotherapy, exercise therapy, and trauma mobility support.",
    image: "/images/courses/Diploma-in-Physiotherapy-Technology-DPT.avif",
  },
  {
    duration: "Diploma",
    affiliation: "Radiology & X-Ray",
    eligibility: "10+2 Science",
    title: "Diploma in Radiology & Imaging Technology (DMRT)",
    optionValue: "DMRT (Diploma in Radiology & Imaging / X-Ray)",
    desc: "X-Ray positioning, digital imaging, and radiation safety.",
    image: "/images/courses/Diploma-in-Radiology-Imaging-Technology-X-Ray-DMRT.webp",
  },
  {
    duration: "Diploma",
    affiliation: "Public Health",
    eligibility: "10+2 (Any Stream)",
    title: "Diploma in Sanitary Inspector (DSI)",
    optionValue: "DSI (Diploma in Sanitary Inspector)",
    desc: "Hospital hygiene, infection control, and public sanitation.",
    image: "/images/courses/Diploma-in-Sanitary-Inspector-DSI.webp",
  },
  {
    duration: "Certificate",
    affiliation: "Clinical Support",
    eligibility: "10th / 10+2",
    title: "Certificate in Medical Dresser (CMD)",
    optionValue: "CMD (Certificate in Medical Dresser)",
    desc: "First-aid, wound dressing, and outpatient dressing room support.",
    image: "/images/courses/Certificate-in-Medical-Dresser-CMD-1.webp",
  },
];

const SPECIAL_FEATURES = [
  {
    index: "01",
    category: "Campus",
    tag: "Prime Location",
    title:
      "Hospital & Institute established in the heart of Mithapur, Patna with easy rail & road access.",
    imageSrc: "/images/hospital-building-bg.jpg",
    imagePosition: "object-center",
    color: "forest" as const,
  },
  {
    index: "02",
    category: "Clinical",
    tag: "Own Hospital Practicals",
    title:
      "Well-equipped own 24/7 multispecialty hospital for daily hands-on clinical & OT training.",
    imageSrc: "/images/emergency-wing.webp",
    imagePosition: "object-center",
    color: "emerald" as const,
  },
  {
    index: "03",
    category: "Faculty",
    tag: "Qualified Faculty",
    title:
      "Well-qualified doctors, nursing professors, and clinical tutors mentoring every batch.",
    imageSrc: "/images/uploads/WhatsApp-Image-2023-04-28-at-1.18.36-AM-1.webp",
    imagePosition: "object-[center_20%]",
    color: "forest" as const,
  },
  {
    index: "04",
    category: "Labs & OT",
    tag: "Modern Equipment",
    title:
      "All modern equipment across laboratories, OT, radiology, pathology, and nursing skill labs.",
    imageSrc: "/images/modern-equipment.jpg",
    imagePosition: "object-center",
    color: "neutral" as const,
  },
  {
    index: "05",
    category: "Academics",
    tag: "Regular Classes",
    title:
      "Regular classes in all disciplines with structured theory lectures and practical assessments.",
    imageSrc: "/images/uploads/IMG-20240426-WA0003.webp",
    imagePosition: "object-[center_20%]",
    color: "forest" as const,
  },
  {
    index: "06",
    category: "Resources",
    tag: "Library Available",
    title:
      "Well-stocked nursing and paramedical library with textbooks, reference journals, and quiet study space.",
    imageSrc: "/images/institute-library.jpg",
    imagePosition: "object-center",
    color: "emerald" as const,
  },
];

const INSTITUTE_FACILITIES = [
  {
    icon: BedDouble,
    title: "Separate Hostels for Boys & Girls",
    desc: "Safe, well-managed, and separate hostel facilities available for both boys and girls so outstation students can focus on their studies comfortably.",
  },
  {
    icon: Hospital,
    title: "Practical Training at Our Own Hospital",
    desc: "Unlike standalone colleges, students practice directly in Sri Raj Trust's own 24/7 multispecialty hospital across OPD, ICU, OT, and diagnostic labs.",
  },
  {
    icon: CreditCard,
    title: "Bihar Student Credit Card (BSCC) Facility",
    desc: "Students can avail the Bihar Student Credit Card (BSCC) education loan scheme to fund their Nursing & Paramedical degree or diploma with minimal upfront burden.",
  },
];

const STUDENT_TESTIMONIALS = [
  {
    name: "Rahul Kumar",
    batch: "Student 2022",
    quote:
      "Studying at Sri Raj Paramedical Training Institute has been a transformative experience for me. The supportive faculty, hands-on training, and emphasis on compassionate care have truly prepared me for a fulfilling career in nursing. I am grateful for the opportunities and knowledge I gained here.",
  },
  {
    name: "Sweta",
    batch: "Student 2021",
    quote:
      "Sri Raj Paramedical Training Institute join karke meri zindagi mein ek naya mod aaya hai. Yahaan ke professors ki madad se aur practical training se mujhe nursing ke field mein ek behtar career ki shuruaat mil gayi hai. Main is institute ko sabko zaroor salah karta hoon.",
  },
  {
    name: "Neha Singh",
    batch: "Student 2018",
    quote:
      "Sri Raj Paramedical Training Institute provided me with the skills and confidence I needed to excel in the healthcare industry. The curriculum is comprehensive, the facilities are top-notch, and the support from staff and peers is unparalleled. I am proud to be a graduate of this esteemed institution.",
  },
  {
    name: "Heena",
    batch: "Student 2022",
    quote:
      "Yahan ke supportive faculty aur practical training ne mujhe not only professional growth di hai, balki mujhe ek strong aur confident nurse banna ka mauka bhi diya hai. Main is institute ko sab ladkiyon ko zaroor recommend karti hoon, jo apne sapnon ko asliyat mein badalna chahti hain.",
  },
];

export function NursingParamedicalView() {
  const [wing, setWing] = useState<
    "nursing" | "paramedical-degree" | "paramedical-diploma"
  >("nursing");
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(
    null
  );
  const modalTriggerRef = useRef<HTMLElement | null>(null);
  const modalCloseBtnRef = useRef<HTMLButtonElement | null>(null);
  const courseTabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const courseWings = [
    "nursing",
    "paramedical-degree",
    "paramedical-diploma",
  ] as const;

  const handleCourseTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") {
      nextIndex = (index + 1) % courseWings.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (index - 1 + courseWings.length) % courseWings.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = courseWings.length - 1;
    }
    if (nextIndex !== null) {
      e.preventDefault();
      setWing(courseWings[nextIndex]);
      courseTabRefs.current[nextIndex]?.focus();
    }
  };

  const openCourseModal = (
    prog: ProgramItem,
    triggerEl?: HTMLElement | null
  ) => {
    modalTriggerRef.current =
      triggerEl ?? (document.activeElement as HTMLElement | null);
    setSelectedProgram(prog);
  };

  const closeCourseModal = useCallback(() => {
    setSelectedProgram(null);
    requestAnimationFrame(() => {
      modalTriggerRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (!selectedProgram) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => {
      modalCloseBtnRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeCourseModal();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProgram, closeCourseModal]);
  const [studentName, setStudentName] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState<string>(ALL_COURSE_OPTIONS[0]);
  const [qualification, setQualification] = useState("10+2 Science (PCB / PCM)");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const programs =
    wing === "nursing"
      ? NURSING_PROGRAMS
      : wing === "paramedical-degree"
      ? PARAMEDICAL_DEGREE_PROGRAMS
      : PARAMEDICAL_DIPLOMA_PROGRAMS;

  const handleInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: studentName,
          phone,
          email: "admissions@srirajtrusthospital.com",
          message: `Admission Inquiry — Course: ${course}, Qualification: ${qualification}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to submit admission inquiry.");
        return;
      }
      setStatus("success");
      setFeedback(
        "Admission inquiry received! Our Mithapur admissions office will call you back shortly."
      );
      setStudentName("");
      setPhone("");
    } catch {
      setStatus("error");
      setFeedback("Network error occurred. Please try again.");
    }
  };

  return (
    <>
    <div className="space-y-14">
      {/* Motto + Special Features */}
      <ScrollReveal>
        <section className="space-y-6">
        <div className="bg-gradient-to-r from-[#005450] to-[#1F4E46] rounded-xl p-5 sm:p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm text-center md:text-left">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FFC776]">
              Sri Raj Nursing &amp; Paramedical Institute • Est. 2013
            </p>
            <h2 className="text-[clamp(1.375rem,1.1rem+1.3vw,2rem)] font-bold mt-1 leading-tight break-words">
              &ldquo;Least Investment,&nbsp;
              <span className="block sm:inline">Best Performance&rdquo;</span>
            </h2>
          </div>
          <a
            href="#admission-inquiry"
            className="inline-flex items-center justify-center w-full md:w-auto min-h-[44px] bg-[#FECD70] hover:bg-[#f7b95e] text-[#412D00] font-bold px-6 py-3 rounded-full text-sm transition-colors shrink-0"
          >
            Apply for Admission
          </a>
        </div>

        <div className="bg-white rounded-2xl border border-[#E5E3DC] p-4 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                Why Choose Sri Raj Institute
              </p>
              <h2 className="text-[clamp(1.375rem,1.1rem+1.3vw,2rem)] font-bold text-[#004D49] leading-tight">
                Special Features
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
                Practical hospital exposure, experienced faculty, and campus
                facilities built for nursing and paramedical students.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EFF4F2] border border-[#DCE6E1] text-xs font-semibold text-[#005450] self-start sm:self-end shrink-0">
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>15 Nursing &amp; Paramedical Programs</span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {SPECIAL_FEATURES.map((feat) => (
              <AnimatedFeatureCard
                key={feat.index}
                index={feat.index}
                category={feat.category}
                tag={feat.tag}
                title={feat.title}
                imageSrc={feat.imageSrc}
                imagePosition={feat.imagePosition}
                color={feat.color}
              />
            ))}
          </div>
        </div>
        </section>
      </ScrollReveal>

      {/* Student Facilities: Hostels, Own Hospital, BSCC */}
      <ScrollReveal>
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              Campus &amp; Student Support
            </p>
            <h2 className="text-[clamp(1.375rem,1.1rem+1.5vw,2.25rem)] font-bold text-[#004D49] leading-tight">
              Hostels, Practical Hospital &amp; Bihar Student Credit Card
            </h2>
            <div className="mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-[#005450] to-emerald-500" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {INSTITUTE_FACILITIES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group relative min-w-0 bg-gradient-to-b from-white to-[#F3F8F5] rounded-2xl border border-[#DCE6E1] p-6 sm:p-7 shadow-xs hover:-translate-y-1.5 hover:shadow-lg hover:border-[#005450]/35 transition-all duration-300 text-center flex flex-col items-center space-y-4 overflow-hidden"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#005450] via-emerald-500 to-[#005450] opacity-75 group-hover:opacity-100 transition-opacity" />
                  <div className="w-14 h-14 rounded-2xl bg-[#EFF4F2] border border-[#DCE6E1] text-[#005450] group-hover:bg-[#005450] group-hover:text-white group-hover:scale-110 transition-all duration-300 flex items-center justify-center shadow-xs">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#004D49] leading-snug break-words">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed break-words">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </ScrollReveal>

      {/* Courses */}
      <ScrollReveal>
        <section id="courses-offered" className="space-y-8 scroll-mt-24">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              Build Your Future In Healthcare
            </p>
            <h2 className="text-[clamp(1.5rem,1.15rem+1.6vw,2.25rem)] font-bold text-[#004D49] leading-tight">
              Courses Offered (Est. 2013)
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Bihar Nursing Council recognized &amp; Aryabhatta Knowledge
              University (AKU) affiliated programs combining classroom theory
              with live hospital training.
            </p>
            <div className="w-20 h-1 rounded-full bg-gradient-to-r from-[#005450] to-emerald-500" />
          </div>

          <div className="flex justify-center">
            <div
              role="tablist"
              aria-label="Course Categories"
              className="flex items-center gap-1.5 overflow-x-auto max-w-full bg-white p-1.5 rounded-2xl border border-[#DCE6E1] shadow-xs"
            >
              <button
                ref={(el) => {
                  courseTabRefs.current[0] = el;
                }}
                id="course-tab-nursing"
                type="button"
                role="tab"
                aria-selected={wing === "nursing"}
                aria-controls="course-tabpanel"
                tabIndex={wing === "nursing" ? 0 : -1}
                onClick={() => setWing("nursing")}
                onKeyDown={(e) => handleCourseTabKeyDown(e, 0)}
                className={`min-h-[44px] shrink-0 whitespace-nowrap px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450] ${
                  wing === "nursing"
                    ? "bg-[#005450] text-white shadow-sm"
                    : "text-slate-700 hover:text-[#005450] hover:bg-[#EFF4F2]/60"
                }`}
              >
                Nursing
              </button>
              <button
                ref={(el) => {
                  courseTabRefs.current[1] = el;
                }}
                id="course-tab-paramedical-degree"
                type="button"
                role="tab"
                aria-selected={wing === "paramedical-degree"}
                aria-controls="course-tabpanel"
                tabIndex={wing === "paramedical-degree" ? 0 : -1}
                onClick={() => setWing("paramedical-degree")}
                onKeyDown={(e) => handleCourseTabKeyDown(e, 1)}
                className={`min-h-[44px] shrink-0 whitespace-nowrap px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450] ${
                  wing === "paramedical-degree"
                    ? "bg-[#005450] text-white shadow-sm"
                    : "text-slate-700 hover:text-[#005450] hover:bg-[#EFF4F2]/60"
                }`}
              >
                Paramedical Degree
              </button>
              <button
                ref={(el) => {
                  courseTabRefs.current[2] = el;
                }}
                id="course-tab-paramedical-diploma"
                type="button"
                role="tab"
                aria-selected={wing === "paramedical-diploma"}
                aria-controls="course-tabpanel"
                tabIndex={wing === "paramedical-diploma" ? 0 : -1}
                onClick={() => setWing("paramedical-diploma")}
                onKeyDown={(e) => handleCourseTabKeyDown(e, 2)}
                className={`min-h-[44px] shrink-0 whitespace-nowrap px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450] ${
                  wing === "paramedical-diploma"
                    ? "bg-[#005450] text-white shadow-sm"
                    : "text-slate-700 hover:text-[#005450] hover:bg-[#EFF4F2]/60"
                }`}
              >
                Diploma &amp; Certificate
              </button>
            </div>
          </div>

          <div
            id="course-tabpanel"
            role="tabpanel"
            aria-labelledby={`course-tab-${wing}`}
            className={`grid grid-cols-1 gap-5 sm:gap-6 ${
              programs.length === 3
                ? "md:grid-cols-3"
                : "sm:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {programs.map((prog) => (
              <article
                key={prog.title}
                className="group min-w-0 bg-white rounded-2xl border border-[#DCE6E1] shadow-xs hover:-translate-y-1 hover:shadow-lg hover:border-[#005450]/35 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div className="min-w-0">
                  <div className="relative aspect-[16/10] w-full bg-[#EFF4F2] overflow-hidden">
                    <Image
                      src={prog.image}
                      alt={prog.title}
                      fill
                      loading="eager"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#002D2A]/55 via-transparent to-transparent"
                    />
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FECD70] text-[#412D00] sm:bg-white/95 sm:text-[#004D49] text-[11px] font-bold shadow-xs">
                      <Clock className="w-3 h-3 sm:text-emerald-700" />
                      {prog.duration}
                    </span>
                  </div>
                  <div className="h-1 w-full bg-gradient-to-r from-[#005450] via-emerald-500 to-[#005450]" />

                  <div className="p-4 sm:p-6 text-center space-y-2.5 min-w-0">
                    <p className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                      <Award className="w-3.5 h-3.5 shrink-0" />
                      <span>{prog.affiliation}</span>
                    </p>
                    <h3 className="text-lg sm:text-xl font-bold text-[#004D49] leading-snug break-words">
                      {prog.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed break-words">
                      {prog.desc}
                    </p>
                    <p className="pt-1 text-[11px] sm:text-xs font-semibold text-[#005450] bg-[#EFF4F2]/70 rounded-lg py-1.5 px-3 inline-block break-words">
                      Eligibility: {prog.eligibility}
                    </p>
                  </div>
                </div>

                <div className="px-4 sm:px-5 pb-5 pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={(e) => openCourseModal(prog, e.currentTarget)}
                    className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-full border border-[#DCE6E1] bg-[#EFF4F2]/60 hover:bg-[#EFF4F2] text-xs font-semibold text-[#005450] hover:text-[#003D3A] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450]"
                  >
                    View Course Details
                  </button>
                  <a
                    href="#admission-inquiry"
                    onClick={() => setCourse(prog.optionValue)}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2 rounded-full bg-[#005450] hover:bg-[#003D3A] text-white text-xs font-semibold transition-colors shadow-xs"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Student Testimonials */}
      <ScrollReveal>
        <TestimonialsSection
          eyebrow="Our Students Testimonial"
          title="Voices from Sri Raj Paramedical & Nursing Institute"
          description="Hear directly from our alumni and current batches about practical hospital training, faculty support, and campus life."
          testimonials={STUDENT_TESTIMONIALS.map((t) => ({
            author: {
              name: t.name,
              handle: t.batch,
            },
            text: t.quote,
          }))}
        />
      </ScrollReveal>

      {/* Know Your Faculty CTA */}
      <ScrollReveal>
        <section className="bg-white rounded-xl border border-[#E5E3DC] p-5 sm:p-8 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4 min-w-0">
            <div className="w-12 h-12 rounded-xl bg-[#EFF4F2] text-[#005450] flex items-center justify-center shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <h2 className="text-xl sm:text-2xl font-bold text-[#004D49]">
                Know Your Faculty
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                View our complete Nursing &amp; Paramedical teaching staff list
                with designations and experience.
              </p>
            </div>
          </div>

          <Link
            href="/faculty"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] bg-[#005450] hover:bg-[#003D3A] text-white font-semibold px-6 py-3 rounded-full text-sm transition-colors shrink-0"
          >
            <span>Know Your Faculty</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
        </section>
      </ScrollReveal>

      {/* Admission Inquiry Form */}
      <section
        id="admission-inquiry"
        className="max-w-3xl mx-auto bg-white rounded-xl border border-[#E5E3DC] shadow-xs p-5 sm:p-8 scroll-mt-24"
      >
        <h2 className="text-[clamp(1.375rem,1.1rem+1vw,1.75rem)] font-bold text-[#004D49]">
          Submit Admission Inquiry
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Our Mithapur admissions office will call you back with fee structure
          and seat availability.
        </p>

        {status === "success" && (
          <div className="mt-5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-3 text-sm">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p>{feedback}</p>
          </div>
        )}

        {status === "error" && (
          <div className="mt-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 flex items-start gap-3 text-sm">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <p>{feedback}</p>
          </div>
        )}

        <form onSubmit={handleInquiry} className="mt-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div className="min-w-0">
              <label
                htmlFor="studentName"
                className="block text-xs font-semibold text-[#004D49] mb-1.5"
              >
                Student Full Name <span aria-hidden="true" className="text-red-600">*</span>
              </label>
              <input
                id="studentName"
                name="studentName"
                type="text"
                required
                autoComplete="name"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="e.g. Priya Kumari"
                className="w-full min-w-0 max-w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 text-[16px] sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#005450]"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="studentPhone"
                className="block text-xs font-semibold text-[#004D49] mb-1.5"
              >
                Mobile Number <span aria-hidden="true" className="text-red-600">*</span>
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="studentPhone"
                  name="studentPhone"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 91624 13233"
                  className="w-full min-w-0 max-w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-[16px] sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#005450]"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div className="min-w-0">
              <label
                htmlFor="preferredCourse"
                className="block text-xs font-semibold text-[#004D49] mb-1.5"
              >
                Preferred Course <span aria-hidden="true" className="text-red-600">*</span>
              </label>
              <select
                id="preferredCourse"
                name="preferredCourse"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                className="w-full min-w-0 max-w-full min-h-[44px] pl-3 pr-8 sm:px-4 py-2.5 rounded-xl border border-slate-300 text-[16px] sm:text-sm tracking-tight sm:tracking-normal bg-white focus:outline-none focus:ring-2 focus:ring-[#005450]"
              >
                {ALL_COURSE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label
                htmlFor="qualification"
                className="block text-xs font-semibold text-[#004D49] mb-1.5"
              >
                Highest Qualification <span aria-hidden="true" className="text-red-600">*</span>
              </label>
              <select
                id="qualification"
                name="qualification"
                value={qualification}
                onChange={(e) => setQualification(e.target.value)}
                className="w-full min-w-0 max-w-full min-h-[44px] pl-3 pr-8 sm:px-4 py-2.5 rounded-xl border border-slate-300 text-[16px] sm:text-sm tracking-tight sm:tracking-normal bg-white focus:outline-none focus:ring-2 focus:ring-[#005450]"
              >
                <option>10+2 Science (PCB / PCM)</option>
                <option>10+2 Arts / Commerce</option>
                <option>10th Pass</option>
                <option>Graduate</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] bg-[#005450] hover:bg-[#003D3A] disabled:opacity-60 text-white font-semibold px-6 py-3 rounded-full text-sm transition-colors"
          >
            {status === "submitting" && (
              <Loader2 className="w-4 h-4 animate-spin" />
            )}
            <span>Request Admission Callback</span>
          </button>
        </form>
      </section>
    </div>

    {selectedProgram && (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="course-modal-title"
        className="fixed inset-0 z-[60] bg-black/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
        onClick={closeCourseModal}
      >
        <div
          className="bg-white rounded-2xl border border-[#DCE6E1] max-w-lg w-full max-h-[90dvh] overflow-y-auto shadow-2xl flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative h-40 sm:h-52 w-full bg-[#EFF4F2] shrink-0">
            <Image
              src={selectedProgram.image}
              alt={selectedProgram.title}
              fill
              sizes="(max-width: 640px) 100vw, 512px"
              className="object-cover object-top"
            />
            <button
              ref={modalCloseBtnRef}
              type="button"
              onClick={closeCourseModal}
              aria-label="Close course details"
              className="absolute top-3 right-3 min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-white/95 text-[#004D49] flex items-center justify-center shadow-sm hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-4 sm:p-6 space-y-3.5 sm:space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-md bg-[#EFF4F2] text-[#005450] text-xs font-bold">
                {selectedProgram.duration}
              </span>
              <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 text-xs font-bold">
                {selectedProgram.affiliation}
              </span>
            </div>
            <h3
              id="course-modal-title"
              className="text-lg sm:text-xl font-bold text-[#004D49] leading-snug break-words"
            >
              {selectedProgram.title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {selectedProgram.desc}
            </p>
            <div className="rounded-xl bg-[#F8F7F4] border border-[#E5E3DC] p-3.5 sm:p-4 space-y-2 text-xs sm:text-sm text-[#004D49]">
              <p className="flex items-start gap-2 font-semibold">
                <BookOpenCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>Eligibility: {selectedProgram.eligibility}</span>
              </p>
              <p className="flex items-start gap-2 font-semibold">
                <Hospital className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>Practical Training: Own 24/7 Multispecialty Hospital</span>
              </p>
              <p className="flex items-start gap-2 font-semibold">
                <CreditCard className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>Bihar Student Credit Card (BSCC) &amp; Hostels Available</span>
              </p>
            </div>
            <div className="pt-1 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={closeCourseModal}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full border border-slate-300 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450]"
              >
                Close
              </button>
              <a
                href="#admission-inquiry"
                onClick={() => {
                  setCourse(selectedProgram.optionValue);
                  closeCourseModal();
                }}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-6 py-2.5 rounded-full bg-[#005450] hover:bg-[#003D3A] text-white text-xs sm:text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005450]"
              >
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    )}
    </>
  );
}

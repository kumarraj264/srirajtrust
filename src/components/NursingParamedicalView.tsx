"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Phone,
  Building2,
  Hospital,
  GraduationCap,
  CreditCard,
} from "lucide-react";
import { AnimatedFeatureCard } from "@/components/ui/feature-card-1";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { TestimonialsSection } from "@/components/ui/testimonials-with-marquee";
import { NURSING_FACULTY, PARAMEDICAL_FACULTY } from "@/data/faculty";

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
  badge: string;
  title: string;
  optionValue: CourseOption;
  desc: string;
}

const NURSING_PROGRAMS: ProgramItem[] = [
  {
    badge: "3 Years • Bihar Nursing Council",
    title: "GNM (General Nursing & Midwifery)",
    optionValue: "GNM (General Nursing & Midwifery)",
    desc: "10+2 (40% aggregate). Includes ICU, maternity, and surgical ward rotations.",
  },
  {
    badge: "2 Years • Bihar Nursing Council",
    title: "ANM (Auxiliary Nurse Midwifery)",
    optionValue: "ANM (Auxiliary Nurse Midwifery)",
    desc: "10+2 in any stream. Maternal-child health, immunization, and community clinics.",
  },
  {
    badge: "4 Years • Degree",
    title: "B.Sc. Nursing",
    optionValue: "B.Sc. Nursing",
    desc: "Undergraduate nursing degree with supervised hospital clinical training.",
  },
];

const PARAMEDICAL_DEGREE_PROGRAMS: ProgramItem[] = [
  {
    badge: "Degree • AKU Affiliated",
    title: "Bachelor in Medical Lab. Technology (BMLT)",
    optionValue: "BMLT (Bachelor in Medical Lab. Technology)",
    desc: "Clinical pathology, hematology, microbiology, and biochemistry training.",
  },
  {
    badge: "Degree • Rehab",
    title: "Bachelor in Physiotherapy Technology (BPT)",
    optionValue: "BPT (Bachelor in Physiotherapy Technology)",
    desc: "Orthopedic, neurological, and post-surgical physical rehabilitation.",
  },
  {
    badge: "Degree • Imaging",
    title: "Bachelor in Radiology & Imaging Technology (BRIT)",
    optionValue: "BRIT (Bachelor in Radiology & Imaging Technology)",
    desc: "Diagnostic radiography, X-Ray, and medical imaging workflows.",
  },
  {
    badge: "Degree • Management",
    title: "Bachelor of Hospital Management (BHM)",
    optionValue: "BHM (Bachelor of Hospital Management)",
    desc: "Hospital operations, patient administration, and healthcare management.",
  },
  {
    badge: "Degree • Therapy",
    title: "Bachelor of Occupational Therapy (BOPT)",
    optionValue: "BOPT (Bachelor of Occupational Therapy)",
    desc: "Therapeutic rehabilitation for daily living and functional recovery.",
  },
  {
    badge: "4 Years • Degree",
    title: "Bachelor in Operation Technology (BOTT)",
    optionValue: "BOTT (Bachelor in Operation Technology)",
    desc: "4-year undergraduate degree covering operation theatre management, surgical instrumentation, sterilization, and anaesthesia assistance.",
  },
];

const PARAMEDICAL_DIPLOMA_PROGRAMS: ProgramItem[] = [
  {
    badge: "Diploma • Lab",
    title: "Diploma in Medical Laboratory Technology (DMLT)",
    optionValue: "DMLT (Diploma in Medical Laboratory Technology)",
    desc: "Practical hematology and diagnostic sample analysis in hospital labs.",
  },
  {
    badge: "Diploma • Surgical",
    title: "Diploma in Operation Theatre Assistant (DOTA)",
    optionValue: "DOTA (Diploma in Operation Theatre Assistant)",
    desc: "OT preparation, instrument sterilization, and surgical assistance.",
  },
  {
    badge: "Diploma • Rehab",
    title: "Diploma in Physiotherapy Technology (DPT)",
    optionValue: "DPT (Diploma in Physiotherapy Technology)",
    desc: "Electrotherapy, exercise therapy, and trauma mobility support.",
  },
  {
    badge: "Diploma • X-Ray",
    title: "Diploma in Radiology & Imaging Technology (DMRT)",
    optionValue: "DMRT (Diploma in Radiology & Imaging / X-Ray)",
    desc: "X-Ray positioning, digital imaging, and radiation safety.",
  },
  {
    badge: "Diploma • Public Health",
    title: "Diploma in Sanitary Inspector (DSI)",
    optionValue: "DSI (Diploma in Sanitary Inspector)",
    desc: "Hospital hygiene, infection control, and public sanitation.",
  },
  {
    badge: "Certificate",
    title: "Certificate in Medical Dresser (CMD)",
    optionValue: "CMD (Certificate in Medical Dresser)",
    desc: "First-aid, wound dressing, and outpatient dressing room support.",
  },
];

const SPECIAL_FEATURES = [
  {
    index: "001",
    tag: "PRIME LOCATION",
    title:
      "Hospital & Institute established in the heart of Mithapur, Patna with easy rail & road access.",
    imageSrc: "/images/hospital-building-bg.jpg",
    color: "blue" as const,
  },
  {
    index: "002",
    tag: "OWN HOSPITAL PRACTICALS",
    title:
      "Well-equipped own 24/7 multispecialty hospital for daily hands-on clinical & OT training.",
    imageSrc: "/images/emergency-wing.png",
    color: "orange" as const,
  },
  {
    index: "003",
    tag: "QUALIFIED FACULTY",
    title:
      "Well-qualified doctors, nursing professors, and clinical tutors mentoring every batch.",
    imageSrc: "/images/uploads/WhatsApp-Image-2023-04-28-at-1.18.36-AM-1.webp",
    color: "purple" as const,
  },
  {
    index: "004",
    tag: "Modern Equipment",
    title:
      "All modern equipment across laboratories, OT, radiology, pathology, and nursing skill labs.",
    imageSrc: "/images/modern-equipment.jpg",
    color: "blue" as const,
  },
  {
    index: "005",
    tag: "REGULAR CLASSES",
    title:
      "Regular classes in all disciplines with structured theory lectures and practical assessments.",
    imageSrc: "/images/uploads/IMG-20240426-WA0003.webp",
    color: "orange" as const,
  },
  {
    index: "006",
    tag: "LIBRARY AVAILABLE",
    title:
      "Well-stocked nursing and paramedical library with textbooks, reference journals, and quiet study space.",
    imageSrc: "/images/institute-library.jpg",
    color: "purple" as const,
  },
];

const INSTITUTE_FACILITIES = [
  {
    icon: Building2,
    title: "Separate Hostels for Boys & Girls",
    desc: "Safe, well-managed, and separate hostel facilities available for both boys and girls so outstation students can focus on their studies comfortably.",
  },
  {
    icon: Hospital,
    title: "Own Hospital for Practical Training",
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
  const [facultyTab, setFacultyTab] = useState<"nursing" | "paramedical">(
    "nursing"
  );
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
    <div className="space-y-14">
      {/* Motto + Special Features */}
      <ScrollReveal>
        <section className="space-y-6">
        <div className="bg-gradient-to-r from-[#005450] to-[#1F4E46] rounded-xl p-6 sm:p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#FFC776]">
              Sri Raj Nursing &amp; Paramedical Institute • Est. 2013
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold mt-1">
              &ldquo;Least Investment,{" "}
              <span className="block sm:inline">Best Performance&rdquo;</span>
            </h2>
          </div>
          <a
            href="#admission-inquiry"
            className="inline-flex items-center justify-center bg-[#FFC776] hover:bg-[#f7b95e] text-[#004D49] font-bold px-6 py-3 rounded-full text-sm transition-colors shrink-0 self-start md:self-auto"
          >
            Apply for Admission
          </a>
        </div>

        <div className="bg-white rounded-xl border border-[#E5E3DC] p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#005450]">
                Why Choose Sri Raj Institute
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#004D49] mt-1">
                Special Features
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#005450] self-start">
              <GraduationCap className="w-4 h-4" />
              <span>15 Nursing &amp; Paramedical Programs</span>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SPECIAL_FEATURES.map((feat) => (
              <AnimatedFeatureCard
                key={feat.index}
                index={feat.index}
                tag={feat.tag}
                title={feat.title}
                imageSrc={feat.imageSrc}
                color={feat.color}
              />
            ))}
          </div>
        </div>
        </section>
      </ScrollReveal>

      {/* Student Facilities: Hostels, Own Hospital, BSCC */}
      <ScrollReveal>
        <section className="space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#005450]">
            Campus &amp; Student Support
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#004D49] mt-1">
            Hostels, Practical Hospital &amp; Bihar Student Credit Card
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INSTITUTE_FACILITIES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-xl border border-[#E5E3DC] p-6 shadow-xs space-y-3 text-center flex flex-col items-center"
              >
                <div className="w-11 h-11 rounded-lg bg-[#EFF4F2] text-[#005450] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#004D49]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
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
        <section id="courses-offered" className="space-y-6 scroll-mt-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#004D49]">
              Courses Offered (Est. 2013)
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Bihar Nursing Council recognized &amp; AKU affiliated programs.
            </p>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 bg-white p-1.5 rounded-xl border border-[#E5E3DC] self-start">
            <button
              type="button"
              onClick={() => setWing("nursing")}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                wing === "nursing"
                  ? "bg-[#005450] text-white"
                  : "text-slate-700 hover:text-[#005450]"
              }`}
            >
              Nursing (3)
            </button>
            <button
              type="button"
              onClick={() => setWing("paramedical-degree")}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                wing === "paramedical-degree"
                  ? "bg-[#005450] text-white"
                  : "text-slate-700 hover:text-[#005450]"
              }`}
            >
              Paramedical Degree (6)
            </button>
            <button
              type="button"
              onClick={() => setWing("paramedical-diploma")}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                wing === "paramedical-diploma"
                  ? "bg-[#005450] text-white"
                  : "text-slate-700 hover:text-[#005450]"
              }`}
            >
              Diploma &amp; Certificate (6)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {programs.map((prog) => (
            <div
              key={prog.title}
              className="bg-white rounded-xl border border-[#E5E3DC] p-5 shadow-xs flex flex-col justify-between text-center"
            >
              <div className="space-y-2">
                <p className="text-xs font-bold text-[#005450]">{prog.badge}</p>
                <h3 className="text-base sm:text-lg font-bold text-[#004D49]">
                  {prog.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {prog.desc}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100 flex justify-center">
                <a
                  href="#admission-inquiry"
                  onClick={() => setCourse(prog.optionValue)}
                  className="px-4 py-1.5 rounded-full bg-[#EFF4F2] hover:bg-[#005450] text-[#005450] hover:text-white text-xs font-semibold transition-colors"
                >
                  Apply Now
                </a>
              </div>
            </div>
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

      {/* Know Your Faculty */}
      <ScrollReveal>
        <section id="know-your-faculty" className="space-y-6 scroll-mt-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#005450]">
                Teaching Staff Directory
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#004D49] mt-1">
                Know Your Faculty
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Experienced principals, professors, tutors, and clinical
                instructors guiding our Nursing &amp; Paramedical batches.
              </p>
            </div>

            <div className="inline-flex flex-wrap gap-1.5 bg-white p-1.5 rounded-xl border border-[#E5E3DC] self-start">
              <button
                type="button"
                onClick={() => setFacultyTab("nursing")}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                  facultyTab === "nursing"
                    ? "bg-[#005450] text-white"
                    : "text-slate-700 hover:text-[#005450]"
                }`}
              >
                Nursing Faculty ({NURSING_FACULTY.length})
              </button>
              <button
                type="button"
                onClick={() => setFacultyTab("paramedical")}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                  facultyTab === "paramedical"
                    ? "bg-[#005450] text-white"
                    : "text-slate-700 hover:text-[#005450]"
                }`}
              >
                Paramedical Faculty ({PARAMEDICAL_FACULTY.length})
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-[#E5E3DC] shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#EFF4F2] border-b border-[#DCE6E1] text-[#004D49] text-xs font-bold uppercase tracking-wider">
                    <th className="py-3.5 px-4 w-16">S.No</th>
                    <th className="py-3.5 px-4">Faculty Name</th>
                    <th className="py-3.5 px-4">Designation</th>
                    <th className="py-3.5 px-4">Experience</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E3DC]/70 text-xs sm:text-sm">
                  {(facultyTab === "nursing"
                    ? NURSING_FACULTY
                    : PARAMEDICAL_FACULTY
                  ).map((member) => (
                    <tr
                      key={`${facultyTab}-${member.sno}`}
                      className="hover:bg-[#F8F7F4]/80 transition-colors"
                    >
                      <td className="py-3 px-4 font-semibold text-[#005450] tabular-nums">
                        {member.sno}
                      </td>
                      <td className="py-3 px-4 font-bold text-[#004D49]">
                        {member.name}
                      </td>
                      <td className="py-3 px-4 text-slate-700">
                        {member.designation}
                      </td>
                      <td className="py-3 px-4 text-slate-600 font-medium">
                        {member.experience}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Admission Inquiry Form */}
      <section
        id="admission-inquiry"
        className="max-w-3xl mx-auto bg-white rounded-xl border border-[#E5E3DC] shadow-xs p-6 sm:p-8 scroll-mt-24"
      >
        <h2 className="text-2xl font-bold text-[#004D49]">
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="studentName"
                className="block text-xs font-semibold text-[#004D49] mb-1.5"
              >
                Student Full Name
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
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#005450]"
              />
            </div>

            <div>
              <label
                htmlFor="studentPhone"
                className="block text-xs font-semibold text-[#004D49] mb-1.5"
              >
                Mobile Number
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="studentPhone"
                  name="studentPhone"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 91624 13233"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#005450]"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="preferredCourse"
                className="block text-xs font-semibold text-[#004D49] mb-1.5"
              >
                Preferred Course
              </label>
              <select
                id="preferredCourse"
                name="preferredCourse"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#005450]"
              >
                {ALL_COURSE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="qualification"
                className="block text-xs font-semibold text-[#004D49] mb-1.5"
              >
                Highest Qualification
              </label>
              <select
                id="qualification"
                name="qualification"
                value={qualification}
                onChange={(e) => setQualification(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#005450]"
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
            className="inline-flex items-center justify-center gap-2 bg-[#005450] hover:bg-[#003D3A] disabled:opacity-60 text-white font-semibold px-6 py-3 rounded-full text-sm transition-colors"
          >
            {status === "submitting" && (
              <Loader2 className="w-4 h-4 animate-spin" />
            )}
            <span>Request Admission Callback</span>
          </button>
        </form>
      </section>
    </div>
  );
}

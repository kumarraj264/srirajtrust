"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Phone,
  Quote,
  Star,
  Building2,
  Hospital,
  GraduationCap,
  CreditCard,
} from "lucide-react";

interface ProgramItem {
  badge: string;
  title: string;
  desc: string;
}

const NURSING_PROGRAMS: ProgramItem[] = [
  {
    badge: "3 Years • Bihar Nursing Council",
    title: "GNM (General Nursing & Midwifery)",
    desc: "10+2 (40% aggregate). Includes ICU, maternity, and surgical ward rotations.",
  },
  {
    badge: "2 Years • Bihar Nursing Council",
    title: "ANM (Auxiliary Nurse Midwifery)",
    desc: "10+2 in any stream. Maternal-child health, immunization, and community clinics.",
  },
  {
    badge: "4 Years • Degree",
    title: "B.Sc. Nursing",
    desc: "Undergraduate nursing degree with supervised hospital clinical training.",
  },
];

const PARAMEDICAL_DEGREE_PROGRAMS: ProgramItem[] = [
  {
    badge: "Degree • AKU Affiliated",
    title: "Bachelor in Medical Lab. Technology (BMLT)",
    desc: "Clinical pathology, hematology, microbiology, and biochemistry training.",
  },
  {
    badge: "Degree • Rehab",
    title: "Bachelor in Physiotherapy Technology (BPT)",
    desc: "Orthopedic, neurological, and post-surgical physical rehabilitation.",
  },
  {
    badge: "Degree • Imaging",
    title: "Bachelor in Radiology & Imaging Technology (BRIT)",
    desc: "Diagnostic radiography, X-Ray, and medical imaging workflows.",
  },
  {
    badge: "Degree • Management",
    title: "Bachelor of Hospital Management (BHM)",
    desc: "Hospital operations, patient administration, and healthcare management.",
  },
  {
    badge: "Degree • Therapy",
    title: "Bachelor of Occupational Therapy (BOPT)",
    desc: "Therapeutic rehabilitation for daily living and functional recovery.",
  },
  {
    badge: "4 Years • Degree",
    title: "Bachelor in Operation Technology (BOTT)",
    desc: "4-year undergraduate degree covering operation theatre management, surgical instrumentation, sterilization, and anaesthesia assistance.",
  },
];

const PARAMEDICAL_DIPLOMA_PROGRAMS: ProgramItem[] = [
  {
    badge: "Diploma • Lab",
    title: "Diploma in Medical Laboratory Technology (DMLT)",
    desc: "Practical hematology and diagnostic sample analysis in hospital labs.",
  },
  {
    badge: "Diploma • Surgical",
    title: "Diploma in Operation Theatre Assistant (DOTA)",
    desc: "OT preparation, instrument sterilization, and surgical assistance.",
  },
  {
    badge: "Diploma • Rehab",
    title: "Diploma in Physiotherapy Technology (DPT)",
    desc: "Electrotherapy, exercise therapy, and trauma mobility support.",
  },
  {
    badge: "Diploma • X-Ray",
    title: "Diploma in Radiology & Imaging Technology (DMRT)",
    desc: "X-Ray positioning, digital imaging, and radiation safety.",
  },
  {
    badge: "Diploma • Public Health",
    title: "Diploma in Sanitary Inspector (DSI)",
    desc: "Hospital hygiene, infection control, and public sanitation.",
  },
  {
    badge: "Certificate",
    title: "Certificate in Medical Dresser (CMD)",
    desc: "First-aid, wound dressing, and outpatient dressing room support.",
  },
];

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
];

const SPECIAL_FEATURES = [
  {
    title: "Prime Location",
    desc: "Hospital & Institute established in the heart of the town (Mithapur, Patna) with easy rail and road connectivity.",
  },
  {
    title: "Well Equipped Own Hospital for Practical",
    desc: "Daily hands-on clinical rotations and live ward/OT training inside our own 24/7 multispecialty hospital.",
  },
  {
    title: "Well Qualified Faculty",
    desc: "Experienced doctors, nursing educators, and clinical tutors dedicated to personal mentoring.",
  },
  {
    title: "All Modern Equipments in All Departments",
    desc: "Updated laboratories, ICU, operation theatre, radiology, pathology, and nursing skill labs.",
  },
  {
    title: "Regular Classes in All Disciplines",
    desc: "Consistent classroom lectures, practical demonstrations, and clinical assessments across every course.",
  },
];

const INSTITUTE_FACILITIES = [
  {
    icon: Building2,
    badge: "Accommodation",
    title: "Separate Hostels for Boys & Girls",
    desc: "Safe, well-managed, and separate hostel facilities available for both boys and girls so outstation students can focus on their studies comfortably.",
  },
  {
    icon: Hospital,
    badge: "Clinical Practice",
    title: "Own Hospital for Practical Training",
    desc: "Unlike standalone colleges, students practice directly in Sri Raj Trust's own 24/7 multispecialty hospital across OPD, ICU, OT, and diagnostic labs.",
  },
  {
    icon: CreditCard,
    badge: "Financial Support",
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
  const [studentName, setStudentName] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState(ALL_COURSE_OPTIONS[0]);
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
      <section className="space-y-6">
        <div className="bg-gradient-to-r from-[#005450] to-[#1F4E46] rounded-3xl p-6 sm:p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#FFC776]">
              Sri Raj Nursing &amp; Paramedical Institute • Est. 2013
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold mt-1">
              &ldquo;Least Investment, Best Performance&rdquo;
            </h2>
          </div>
          <a
            href="#admission-inquiry"
            className="inline-flex items-center justify-center bg-[#FFC776] hover:bg-[#f7b95e] text-[#004D49] font-bold px-6 py-3 rounded-full text-sm transition-colors shrink-0 self-start md:self-auto"
          >
            Apply for Admission
          </a>
        </div>

        <div className="bg-white rounded-3xl border border-[#E5E3DC] p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#005450]">
                Why Choose Sri Raj Institute
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#004D49] mt-1">
                Special Features
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#005450] bg-[#EFF4F2] px-3 py-1.5 rounded-full self-start">
              <GraduationCap className="w-4 h-4" />
              <span>15 Nursing &amp; Paramedical Programs</span>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SPECIAL_FEATURES.map((feat) => (
              <div
                key={feat.title}
                className="rounded-2xl bg-[#F8F7F4] border border-[#E5E3DC] p-5 flex items-start gap-3.5"
              >
                <div className="w-8 h-8 rounded-xl bg-[#005450] text-[#FFC776] flex items-center justify-center shrink-0 mt-0.5">
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-bold text-[#004D49]">
                    {feat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Facilities: Hostels, Own Hospital, BSCC */}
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
                className="bg-white rounded-3xl border border-[#E5E3DC] p-6 shadow-xs space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-[#EFF4F2] text-[#005450] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#EFF4F2] text-[#005450]">
                    {item.badge}
                  </span>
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

      {/* Courses */}
      <section className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#004D49]">
              Courses Offered (Est. 2013)
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Bihar Nursing Council recognized &amp; AKU affiliated programs.
            </p>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 bg-white p-1.5 rounded-2xl sm:rounded-full border border-[#E5E3DC] self-start">
            <button
              type="button"
              onClick={() => setWing("nursing")}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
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
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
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
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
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
              className="bg-white rounded-2xl border border-[#E5E3DC] p-5 shadow-xs flex flex-col justify-between"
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
              <div className="mt-5 pt-3 border-t border-slate-100 flex justify-end">
                <a
                  href="#admission-inquiry"
                  onClick={() => setCourse(prog.title)}
                  className="px-4 py-1.5 rounded-full bg-[#EFF4F2] hover:bg-[#005450] text-[#005450] hover:text-white text-xs font-semibold transition-colors"
                >
                  Apply Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Student Testimonials */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#005450]">
            Our Students Testimonial
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium text-[#004D49] mt-1">
            Voices from Sri Raj Paramedical &amp; Nursing Institute
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {STUDENT_TESTIMONIALS.map((t) => (
            <article
              key={t.name}
              className="bg-white rounded-3xl border border-[#E5E3DC] p-6 sm:p-8 flex items-start gap-4 shadow-xs"
            >
              <Quote className="w-7 h-7 text-[#005450]/30 shrink-0 mt-1" />
              <div className="space-y-3">
                <p className="text-sm text-[#004D49]/85 leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p className="text-xs font-bold text-[#004D49]">
                  {t.name} &bull; {t.batch}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Admission Inquiry Form */}
      <section
        id="admission-inquiry"
        className="max-w-3xl mx-auto bg-white rounded-3xl border border-[#E5E3DC] shadow-xs p-6 sm:p-8 scroll-mt-24"
      >
        <h2 className="text-2xl font-bold text-[#004D49]">
          Submit Admission Inquiry
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Our Mithapur admissions office will call you back with fee structure
          and seat availability.
        </p>

        {status === "success" && (
          <div className="mt-5 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-3 text-sm">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p>{feedback}</p>
          </div>
        )}

        {status === "error" && (
          <div className="mt-5 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-900 flex items-start gap-3 text-sm">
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

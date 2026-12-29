import { NextResponse } from "next/server";
import { z } from "zod";
import { escapeHtml, sendHospitalEmail } from "@/lib/email";
import { addAppointment } from "@/lib/submissions";

const appointmentSchema = z.object({
  patientName: z.string().trim().min(2, "Please enter the patient's full name."),
  phone: z
    .string()
    .trim()
    .min(10, "Please enter a valid 10-digit mobile number.")
    .max(15),
  email: z.string().trim().email("Invalid email").optional().or(z.literal("")),
  specialty: z.string().trim().min(2, "Please select a department."),
  doctor: z.string().trim().optional().or(z.literal("")),
  preferredDate: z.string().trim().min(4, "Please choose a preferred date."),
  timeSlot: z.string().trim().min(2),
  notes: z.string().trim().max(1000).optional().or(z.literal("")),
  website: z.string().optional(), // honeypot
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = appointmentSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid form data." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    if (data.website) {
      return NextResponse.json({ success: true, referenceId: "SRT-OK" });
    }

    const referenceId = `SRT-${Date.now().toString(36).toUpperCase()}`;

    await addAppointment({
      id: referenceId,
      patientName: data.patientName,
      phone: data.phone,
      email: data.email || "",
      specialty: data.specialty,
      doctor: data.doctor || "",
      preferredDate: data.preferredDate,
      timeSlot: data.timeSlot,
      notes: data.notes || "",
    });

    const emailResult = await sendHospitalEmail({
      subject: `[Appointment Request ${referenceId}] ${data.patientName} — ${data.specialty}`,
      replyTo: data.email || undefined,
      html: `
        <h2>New OPD Appointment Request (${escapeHtml(referenceId)})</h2>
        <p><strong>Patient Name:</strong> ${escapeHtml(data.patientName)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(data.phone)}</p>
        <p><strong>Email:</strong> ${escapeHtml(data.email || "Not provided")}</p>
        <p><strong>Department:</strong> ${escapeHtml(data.specialty)}</p>
        <p><strong>Preferred Doctor:</strong> ${escapeHtml(data.doctor || "Any Available")}</p>
        <p><strong>Preferred Date:</strong> ${escapeHtml(data.preferredDate)}</p>
        <p><strong>Time Slot:</strong> ${escapeHtml(data.timeSlot)}</p>
        <p><strong>Notes:</strong> ${escapeHtml(data.notes || "None")}</p>
      `,
    });

    if (!emailResult.delivered) {
      console.error("[Appointment Email Failed]", emailResult.error);
    }

    return NextResponse.json({
      success: true,
      referenceId,
      emailDelivered: emailResult.delivered,
      message:
        "Your appointment request has been received. Our OPD desk will call you shortly to confirm your slot.",
    });
  } catch (error) {
    console.error("Appointment API error:", error);
    return NextResponse.json(
      { error: "Failed to process appointment request." },
      { status: 500 }
    );
  }
}

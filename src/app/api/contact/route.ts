import { NextResponse } from "next/server";
import { z } from "zod";
import { escapeHtml, sendHospitalEmail } from "@/lib/email";
import { addEnquiry } from "@/lib/submissions";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  phone: z
    .string()
    .trim()
    .min(10, "Please enter a valid 10-digit phone number.")
    .max(15),
  email: z.string().trim().email("Please enter a valid email address."),
  message: z.string().trim().min(5, "Please enter your message.").max(2000),
  website: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid contact form data." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    if (data.website) {
      return NextResponse.json({ success: true });
    }

    const isAdmission = data.message.startsWith("Admission Inquiry");
    await addEnquiry({
      type: isAdmission ? "admission" : "contact",
      name: data.name,
      phone: data.phone,
      email: data.email,
      message: data.message,
    });

    const emailResult = await sendHospitalEmail({
      subject: `[Website Inquiry] ${data.name} (${data.phone})`,
      replyTo: data.email,
      html: `
        <h2>New Contact Inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(data.phone)}</p>
        <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(data.message)}</p>
      `,
    });

    if (!emailResult.delivered) {
      console.error("[Contact Email Failed]", emailResult.error);
    }

    return NextResponse.json({
      success: true,
      emailDelivered: emailResult.delivered,
      message:
        "Thank you for contacting Sri Raj Trust Hospital. Our team will get back to you soon.",
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Failed to send contact inquiry." },
      { status: 500 }
    );
  }
}

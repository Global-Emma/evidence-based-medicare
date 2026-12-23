import { NextResponse } from "next/server";
import { appointmentSchema } from "@/lib/validations";
import { getSmtpConfig, sendAppointmentEmail } from "@/lib/mailer";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = appointmentSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid request fields.", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  if (!getSmtpConfig()) {
    return NextResponse.json(
      { ok: false, error: "SMTP email delivery is not configured." },
      { status: 503 }
    );
  }

  try {
    await sendAppointmentEmail(parsed.data);
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to send appointment email.";
    console.error("Appointment email error:", message);
    return NextResponse.json(
      { ok: false, error: "Unable to send enquiry email at this time." },
      { status: 502 }
    );
  }
}

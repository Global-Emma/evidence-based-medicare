import { NextResponse } from "next/server";
import { z } from "zod";
import { appointmentSchema } from "@/lib/validations";
import { getSmtpConfig, sendAppointmentEmail } from "@/lib/mailer";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = appointmentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid request fields.",
        issues: z.flattenError(parsed.error),
      },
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
    const details =
      err instanceof Error
        ? {
            message: err.message,
            code: "code" in err ? (err as { code?: string }).code : undefined,
            responseCode:
              "responseCode" in err
                ? (err as { responseCode?: number }).responseCode
                : undefined,
          }
        : { message: "Failed to send appointment email." };

    console.error("Appointment email error:", details);
    return NextResponse.json(
      { ok: false, error: "Unable to send enquiry email at this time." },
      { status: 502 }
    );
  }
}

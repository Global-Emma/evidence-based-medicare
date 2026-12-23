"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MessageCircle, ShieldAlert, CheckCircle2 } from "lucide-react";
import { appointmentSchema, type AppointmentInput } from "@/lib/validations";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

export function AppointmentForm({ defaultService }: { defaultService?: AppointmentInput["serviceCategory"] }) {
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "fallback">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<AppointmentInput>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      serviceCategory: defaultService ?? "Radiology & Imaging Services",
    },
  });

  function formatRequestSummary(data: AppointmentInput) {
    return [
      `Hello ${siteConfig.name}, I would like to request an appointment:`,
      `Name: ${data.fullName}`,
      `Phone: ${data.phone}`,
      data.email ? `Email: ${data.email}` : null,
      `Category: ${data.serviceCategory}`,
      `Preferred Date & Time: ${data.preferredDate} (${data.preferredTime})`,
      data.message ? `Note: ${data.message}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  }

  async function onSubmit(data: AppointmentInput) {
    setStatus("submitting");
    setErrorMessage(null);
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        // Do not show a fake success message when no backend delivery occurred
        setStatus("fallback");
        setErrorMessage("Online submission is not active on this deployment. Use the WhatsApp enquiry fallback below.");
        return;
      }
      setStatus("sent");
    } catch {
      setStatus("fallback");
      setErrorMessage("Could not reach the booking endpoint. Send your request via WhatsApp or call the centre.");
    }
  }

  const currentValues = getValues();
  const fallbackHref = buildWhatsAppUrl(
    (currentValues.fullName
      ? formatRequestSummary(currentValues)
      : siteConfig.contact.whatsappDefaultMessage) as Parameters<typeof buildWhatsAppUrl>[0]
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8" noValidate>
      <div className="flex items-start gap-3 rounded-xl border border-accent bg-mint-bg p-4 text-sm text-primary-dark">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
        <p>
          Please do not submit confidential medical information through this form. For medical enquiries, contact the centre directly.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-foreground">Full Name *</label>
          <input id="fullName" type="text" {...register("fullName")} className="mt-1.5 w-full rounded-xl border border-border px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" />
          {errors.fullName && <p className="mt-1 text-xs text-red-700">{errors.fullName.message}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-foreground">Phone Number *</label>
          <input id="phone" type="tel" {...register("phone")} className="mt-1.5 w-full rounded-xl border border-border px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-foreground">Email Address (optional)</label>
          <input id="email" type="email" {...register("email")} className="mt-1.5 w-full rounded-xl border border-border px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="serviceCategory" className="block text-sm font-medium text-foreground">Service of Interest *</label>
          <select id="serviceCategory" {...register("serviceCategory")} className="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20">
            <option value="Radiology & Imaging Services">Radiology &amp; Imaging Services</option>
            <option value="Cardiac & Neurological Services">Cardiac &amp; Neurological Services</option>
            <option value="Laboratory Services">Laboratory Services</option>
            <option value="General Medical Screening">General Medical Screening</option>
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="preferredDate" className="block text-sm font-medium text-foreground">Preferred Appointment Date *</label>
          <input id="preferredDate" type="date" {...register("preferredDate")} className="mt-1.5 w-full rounded-xl border border-border px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" />
          {errors.preferredDate && <p className="mt-1 text-xs text-red-700">{errors.preferredDate.message}</p>}
        </div>

        <div>
          <label htmlFor="preferredTime" className="block text-sm font-medium text-foreground">Preferred Time *</label>
          <select id="preferredTime" {...register("preferredTime")} className="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20">
            <option value="">Select window</option>
            <option value="8:00 AM – 11:00 AM">8:00 AM – 11:00 AM</option>
            <option value="11:00 AM – 2:00 PM">11:00 AM – 2:00 PM</option>
            <option value="2:00 PM – 6:00 PM">2:00 PM – 6:00 PM</option>
          </select>
          {errors.preferredTime && <p className="mt-1 text-xs text-red-700">{errors.preferredTime.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-foreground">Additional Message (non-clinical only)</label>
        <textarea id="message" rows={3} {...register("message")} className="mt-1.5 w-full rounded-xl border border-border px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" />
        {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message.message}</p>}
      </div>

      {status === "sent" && (
        <div className="flex items-center gap-2 rounded-xl bg-mint-bg p-4 text-sm font-medium text-primary-dark">
          <CheckCircle2 className="h-5 w-5 text-primary" />
          Request received. Our team will confirm availability during operating hours.
        </div>
      )}

      {status === "fallback" && errorMessage && (
        <div className="space-y-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
          <p>{errorMessage}</p>
          <a href={fallbackHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 font-medium text-white hover:bg-primary-dark">
            <MessageCircle className="h-4 w-4" />
            WhatsApp Enquiry Fallback
          </a>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={status === "submitting"} className="rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark disabled:opacity-60">
          {status === "submitting" ? "Submitting..." : "Submit Appointment Request"}
        </button>
        <a href={fallbackHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary">
          <MessageCircle className="h-4 w-4" />
          Enquire via WhatsApp
        </a>
      </div>
    </form>
  );
}

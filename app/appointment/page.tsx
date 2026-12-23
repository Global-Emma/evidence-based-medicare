// src/app/appointment/page.tsx
import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/shared/PageHeader";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description: "Request a diagnostic appointment or service enquiry with Evidence Based Medical Diagnostic Centre.",
};

async function AppointmentContent({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const allowed = [
    "Radiology & Imaging Services",
    "Cardiac & Neurological Services",
    "Laboratory Services",
    "General Medical Screening",
  ] as const;
  const defaultService = allowed.find((item) => item === service);

  return <AppointmentForm defaultService={defaultService} />;
}

export default function AppointmentPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  return (
    <>
    <Navbar />
      <PageHeader
        crumbLabel="Appointment"
        eyebrow="Enquiries & Scheduling"
        title="Book an Appointment"
        description="Submit non-clinical booking details online or connect directly with our desk on WhatsApp."
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.4fr_0.8fr] lg:px-8">
        <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-mint-bg" />}>
          <AppointmentContent searchParams={searchParams} />
        </Suspense>
        <aside className="space-y-4 rounded-2xl border border-border bg-mint-bg/60 p-6">
          <h2 className="text-lg font-bold text-primary-dark">Direct Desk</h2>
          <p className="text-sm text-foreground">
            Phone: <a href={siteConfig.contact.phoneHref} className="font-semibold text-primary underline">{siteConfig.contact.phoneDisplay}</a>
          </p>
          <p className="text-sm text-foreground">
            Email: <a href={siteConfig.contact.emailHref} className="font-semibold text-primary underline">{siteConfig.contact.email}</a>
          </p>
          <div className="border-t border-border pt-4 text-sm">
            <p className="font-semibold text-foreground">Operating Hours</p>
            {siteConfig.hoursDetailed.map((row) => (
              <div key={row.day} className="mt-1 flex justify-between text-muted">
                <span>{row.day}</span>
                <span>{row.hours}</span>
              </div>
            ))}
          </div>
        </aside>
      </section>
    </>
  );
}

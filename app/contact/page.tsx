// src/app/contact/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Address, phone, email, hours, and Google Maps location for Evidence Based Medical Diagnostic Centre in Awka.",
};

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(siteConfig.location.mapsQuery)}&output=embed`;

  return (
    <>
    <Navbar />
      <PageHeader
        crumbLabel="Contact Us"
        eyebrow="Location & Enquiries"
        title="Contact Evidence Based Medical Diagnostic Centre"
        description="Visit us on St. John of God Secondary School Road, Awka, or reach our desk by phone, email, or WhatsApp."
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="space-y-6">
          <div className="space-y-4 rounded-2xl border border-border bg-white p-6 shadow-sm">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 text-primary" />
              <div>
                <h2 className="font-semibold text-foreground">Address</h2>
                <p className="text-sm text-muted">{siteConfig.location.address}</p>
                <p className="text-xs text-muted">Plus Code: {siteConfig.location.plusCode}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-primary" />
              <a href={siteConfig.contact.phoneHref} className="text-sm font-medium text-primary hover:underline">
                {siteConfig.contact.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-primary" />
              <a href={siteConfig.contact.emailHref} className="text-sm font-medium text-primary hover:underline">
                {siteConfig.contact.email}
              </a>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark">
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <Link href="/appointment" className="rounded-xl border border-border px-4 py-2.5 text-sm font-medium text-foreground hover:border-primary">
                Appointment CTA
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
            <iframe
              title="Evidence Based Medical Diagnostic Centre Google Map"
              src={mapSrc}
              width="100%"
              height="320"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full border-0"
            />
          </div>
        </div>

        <AppointmentForm />
      </section>
    </>
  );
}

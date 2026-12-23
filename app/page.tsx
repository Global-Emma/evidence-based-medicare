// src/app/page.tsx
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { EquipmentPreview } from "@/components/home/EquipmentPreview";
import { FacilitiesPreview } from "@/components/home/FacilitiesPreview";
import { AppointmentCTA } from "@/components/home/AppointmentCta";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/layout/Navbar";

export default function HomePage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(siteConfig.location.mapsQuery)}&output=embed`;

  return (
    <>
      <Navbar />
      <Hero />
      <ServicesOverview />
      <WhyChooseUs />
      <EquipmentPreview />
      <FacilitiesPreview />
      <AppointmentCTA />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Visit Us"
          title="Location & Contact Preview"
          description="Open Monday through Saturday from 8:00 AM to 6:00 PM."
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.35fr]">
          <div className="space-y-4 rounded-2xl border border-border bg-white p-6 shadow-sm">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 text-primary" />
              <div>
                <h3 className="font-semibold text-foreground">Location</h3>
                <p className="text-sm text-muted">{siteConfig.location.address}</p>
                <p className="text-xs text-muted">{siteConfig.location.plusCode}</p>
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
            <div className="flex items-start gap-3 border-t border-border pt-4">
              <Clock className="mt-1 h-5 w-5 text-primary" />
              <div className="w-full space-y-1 text-sm">
                {siteConfig.hoursDetailed.map((item) => (
                  <div key={item.day} className="flex justify-between text-muted">
                    <span>{item.day}</span>
                    <span className="font-medium text-foreground">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
            <iframe
              title="Map of Evidence Based Medical Diagnostic Centre in Awka"
              src={mapSrc}
              width="100%"
              height="380"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-full min-h-80 w-full border-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}

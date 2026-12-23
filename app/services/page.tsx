// src/app/services/page.tsx
import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { ServicesDirectory } from "@/components/services/ServicesDirectory";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Radiology, 3D/TVS ultrasound, Doppler, ECG, EEG, and laboratory diagnostic services in Awka.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <PageHeader
        crumbLabel="Services"
        eyebrow="Diagnostic Catalogue"
        title="Comprehensive Diagnostic Services"
        description="Explore our radiology and imaging, cardiac and neurological, and laboratory investigations."
      />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <ServicesDirectory />
      </section>
    </>
  );
}

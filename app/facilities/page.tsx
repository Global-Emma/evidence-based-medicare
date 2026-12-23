// src/app/facilities/page.tsx
import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { FacilityGallery } from "@/components/facilities/FacilityGallery";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Our Facilities",
  description: "Reception, sample collection, laboratory testing, X-ray, ultrasound, and ECG/EEG spaces in Awka.",
};

export default function FacilitiesPage() {
  return (
    <>
      <Navbar/>
      <PageHeader
        crumbLabel="Facilities"
        eyebrow="Purpose-Built Spaces"
        title="Explore Our Diagnostic Facilities"
        description="View our clinical rooms and replace placeholder cards as official photographs of Evidence Based Medical Diagnostic Centre are added."
      />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <FacilityGallery />
      </section>
    </>
  );
}

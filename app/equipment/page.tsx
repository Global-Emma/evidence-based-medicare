// src/app/equipment/page.tsx
import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { EquipmentShowcase } from "@/components/equipment/EquipmentShowcase";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Our Equipment",
  description: "Radiology units, analyzers, and laboratory equipment at Evidence Based Medical Diagnostic Centre.",
};

export default function EquipmentPage() {
  return (
    <>
    <Navbar />
      <PageHeader
        crumbLabel="Equipment"
        eyebrow="Technology"
        title="Advanced Diagnostic Equipment"
        description="Our diagnostic operations are supported by specialised medical imaging and laboratory equipment used across our various service areas."
      />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <EquipmentShowcase />
      </section>
    </>
  );
}

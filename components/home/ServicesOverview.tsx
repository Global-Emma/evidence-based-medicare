import Link from "next/link";
import { ArrowRight, HeartPulse, Microscope, ScanLine } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

const pillars = [
  {
    title: "Radiology & Imaging",
    description: "Digital X-rays, special contrast studies, 3D ultrasound, TVS, small parts, echocardiography, and Doppler.",
    href: "/services#radiology",
    icon: ScanLine,
    placeholder: "/images/services/radiology.jpg",
  },
  {
    title: "Cardiac & Neurological Diagnostics",
    description: "Non-invasive ECG and EEG recording investigations supporting clinical evaluation.",
    href: "/services#cardiac-neuro",
    icon: HeartPulse,
    placeholder: "/images/services/cardiac-neuro.jpg",
  },
  {
    title: "Laboratory Services",
    description: "Haematology, chemistry, hormonal panels, microbiology, viral screening, and medical screenings.",
    href: "/services#laboratory",
    icon: Microscope,
    placeholder: "/images/services/laboratory.jpg",
  },
];

export function ServicesOverview() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="What We Offer"
        title="Comprehensive Diagnostic Services"
        description="From advanced medical imaging to specialised laboratory investigations, we provide a broad range of diagnostic services designed to support accurate medical assessment."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {pillars.map(({ title, description, href, icon: Icon, placeholder }, idx) => (
          <AnimatedSection key={title} delay={idx * 0.08}>
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-lg">
              <div className="flex h-44 flex-col justify-between bg-surface p-5 transition duration-300 group-hover:bg-mint-bg/70">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-primary shadow-sm transition group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-[11px] text-muted">Placeholder: {placeholder}</span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-xl font-bold text-foreground">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
                </div>
                <Link
                  href={href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition hover:text-primary-dark"
                >
                  View Services
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/layout/Navbar";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Evidence Based Medical Diagnostic Centre in Awka, our mission, vision, core values, and leadership.",
};

const coreValues = [
  "Professionalism",
  "Integrity",
  "Patient Care",
  "Responsibility",
  "Continuous Improvement",
  "Confidentiality",
];

export default function AboutPage() {
  return (
    <>
    <Navbar />
      <PageHeader
        crumbLabel="About Us"
        eyebrow="Who We Are"
        title="About Evidence Based Medical Diagnostic Centre"
        description="Evidence Based Medical Diagnostic Centre is a diagnostic healthcare facility located in Awka, Anambra State, providing a range of radiology, imaging, cardiac, neurological and laboratory diagnostic services."
      />

      <section className="mx-auto max-w-6xl space-y-16 px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          <article className="rounded-2xl border border-border bg-white p-7 shadow-sm">
            <h2 className="text-xl font-bold text-primary-dark">Our Mission</h2>
            <p className="mt-3 leading-relaxed text-muted">
              To provide accessible and dependable medical diagnostic services through professional practice, appropriate technology and a commitment to patient care.
            </p>
          </article>
          <article className="rounded-2xl border border-border bg-mint-bg/60 p-7">
            <h2 className="text-xl font-bold text-primary-dark">Our Vision</h2>
            <p className="mt-3 leading-relaxed text-muted">
              To continually develop as a trusted diagnostic healthcare centre recognised for its commitment to quality service, innovation and patient-focused care.
            </p>
          </article>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-foreground">Our Core Values</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value) => (
              <div key={value} className="flex items-center gap-3 rounded-xl border border-border bg-white p-4">
                <ShieldCheck className="h-5 w-5 shrink-0 text-primary" />
                <span className="font-semibold text-foreground">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid items-center gap-8 rounded-3xl border border-border bg-surface p-8 md:grid-cols-[220px_1fr]">
          <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-dashed border-primary/40 bg-mint-bg">
            <Image
              src={siteConfig.leadership.portraitSrc}
              alt={`Portrait of ${siteConfig.leadership.ceoName}`}
              fill
              sizes="220px"
              className="object-cover object-top"
            />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Leadership</p>
            <h2 className="mt-1 text-2xl font-bold text-foreground">{siteConfig.leadership.ceoName}</h2>
            <p className="mt-1 text-sm font-medium text-muted">{siteConfig.leadership.ceoTitle}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Leading diagnostic operations and patient-focused service delivery at Evidence Based Medical Diagnostic Centre in Awka.
            </p>
            <Link
              href="/appointment"
              className="mt-6 inline-block rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark"
            >
              Book an Appointment
            </Link>
          </div>
        </div>

      </section>
    </>
  );
}

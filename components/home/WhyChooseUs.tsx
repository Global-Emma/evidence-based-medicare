import { CalendarCheck, Building2, Cpu, Layers, MapPin, UserCheck } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

const reasons = [
  { title: "Broad Range of Diagnostic Services", description: "Imaging, cardiac/neurological studies, and laboratory panels under one roof.", icon: Layers },
  { title: "Advanced Diagnostic Equipment", description: "Specialised radiography, ultrasound, and laboratory instruments.", icon: Cpu },
  { title: "Dedicated Diagnostic Facilities", description: "Separate reception, sample collection, testing, imaging, and review spaces.", icon: Building2 },
  { title: "Professional Patient Experience", description: "Respectful, clear guidance from check-in through investigation.", icon: UserCheck },
  { title: "Convenient Location", description: "St. John of God Secondary School Road, Awka, Anambra State.", icon: MapPin },
  { title: "Accessible Appointment Enquiries", description: "Phone, WhatsApp, email, and online booking requests Monday–Saturday.", icon: CalendarCheck },
];

export function WhyChooseUs() {
  return (
    <section className="border-y border-border bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Evidence Based"
          title="Committed to Quality Diagnostics and Patient Care."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ title, description, icon: Icon }, idx) => (
            <AnimatedSection key={title} delay={idx * 0.05}>
              <div className="flex h-full items-start gap-4 rounded-2xl border border-border bg-white p-6 shadow-sm">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mint-bg text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-bold text-foreground">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{description}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

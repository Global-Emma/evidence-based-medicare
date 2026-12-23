import Link from "next/link";
import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

export function AppointmentCTA() {
  return (
    <section className="bg-gradient-to-br from-primary-dark via-primary to-primary-dark py-20 text-white">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Take the Next Step Towards Better Healthcare.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-white/90">
          Contact Evidence Based Medical Diagnostic Centre to make enquiries about our diagnostic services and appointment arrangements.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/appointment"
            className="rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-primary-dark shadow-sm transition hover:bg-mint-bg"
          >
            Book an Appointment
          </Link>
          <a
            href={siteConfig.contact.phoneHref}
            className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            <Phone className="h-4 w-4" />
            Call Our Centre
          </a>
        </div>
      </div>
    </section>
  );
}

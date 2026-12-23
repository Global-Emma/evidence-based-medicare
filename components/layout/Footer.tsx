import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-border bg-primary-dark text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-sm font-bold text-primary-dark">
              EB
            </span>
            <p className="text-sm font-bold leading-snug">{siteConfig.name}</p>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-accent/90">
            Diagnostic healthcare facility in Awka, Anambra State providing radiology, ultrasound, ECG, EEG, and laboratory investigations.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-accent">Quick Links</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/85">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/about" className="hover:text-white">About Us</Link></li>
            <li><Link href="/services" className="hover:text-white">Services</Link></li>
            <li><Link href="/equipment" className="hover:text-white">Equipment</Link></li>
            <li><Link href="/facilities" className="hover:text-white">Facilities</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-accent">Our Services</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/85">
            <li><Link href="/services#radiology" className="hover:text-white">Radiology</Link></li>
            <li><Link href="/services#radiology" className="hover:text-white">Ultrasound</Link></li>
            <li><Link href="/services#laboratory" className="hover:text-white">Laboratory</Link></li>
            <li><Link href="/services#cardiac-neuro" className="hover:text-white">ECG</Link></li>
            <li><Link href="/services#cardiac-neuro" className="hover:text-white">EEG</Link></li>
            <li><Link href="/services#laboratory" className="hover:text-white">Medical Screening</Link></li>
          </ul>
        </div>

        <div className="space-y-3 text-sm text-white/90">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-accent">Contact Information</h2>
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
            <span>{siteConfig.location.address}</span>
          </p>
          <p className="flex items-center gap-2">
            <Phone className="h-4 w-4 shrink-0 text-secondary" />
            <a href={siteConfig.contact.phoneHref} className="hover:underline">{siteConfig.contact.phoneDisplay}</a>
          </p>
          <p className="flex items-center gap-2">
            <Mail className="h-4 w-4 shrink-0 text-secondary" />
            <a href={siteConfig.contact.emailHref} className="hover:underline">{siteConfig.contact.email}</a>
          </p>
          <div className="pt-1 text-xs text-accent">
            <p>Mon – Sat: 8:00 AM – 6:00 PM</p>
            <p>Sunday: Closed</p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15 py-5 text-center text-xs text-white/75">
        Copyright © {year} {siteConfig.name}. All Rights Reserved.
      </div>
    </footer>
  );
}

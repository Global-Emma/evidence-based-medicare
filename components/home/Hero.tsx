"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Activity, ArrowRight, Microscope, ShieldCheck } from "lucide-react";

const floatingBadges = [
  { label: "Advanced Diagnostic Technology", icon: Activity, position: "top-5 -left-3 sm:-left-6" },
  { label: "Comprehensive Medical Investigations", icon: Microscope, position: "bottom-20 -right-2 sm:-right-6" },
  { label: "Patient-Focused Services", icon: ShieldCheck, position: "-bottom-3 left-6" },
];

interface HeroCardProps {
  src: string;
  alt: string;
  title: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}

function HeroMediaCard({ src, alt, title, sizes, priority = false, className = "" }: HeroCardProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden border border-border bg-surface shadow-sm ${className}`}>
      {!failed ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
          className="object-cover transition duration-500 hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary-dark via-primary to-secondary p-4 text-center text-xs text-white/90">
          <span>Add {src}</span>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
      <p className="relative z-10 flex h-full items-end p-4 text-sm font-semibold text-white">{title}</p>
    </div>
  );
}

export function Hero() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-mint-bg/80 via-white to-white pt-10 pb-20 lg:pt-14 lg:pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="space-y-6"
        >
          <span className="inline-flex items-center rounded-full border border-accent bg-mint-bg px-4 py-1.5 text-xs font-semibold tracking-wider text-primary-dark">
            ADVANCED MEDICAL DIAGNOSTICS &amp; IMAGING
          </span>

          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
            Your Health Deserves Clarity, Precision &amp; Care.
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            At Evidence Based Medical Diagnostic Centre, we combine advanced diagnostic technology, professional expertise and patient-focused care to provide reliable medical investigations that support better healthcare decisions.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <Link
              href="/appointment"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-primary-dark"
            >
              Book an Appointment
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center rounded-xl border border-border bg-white px-6 py-3.5 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary"
            >
              Explore Our Services
            </Link>
          </div>

          <p className="border-t border-border/80 pt-4 text-xs font-medium tracking-wide text-muted sm:text-sm">
            Professional Diagnostics. Advanced Technology. Patient-Focused Care.
          </p>
        </motion.div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="grid grid-cols-12 gap-4">
            <HeroMediaCard
              src="/images/hero/hero-imaging.jpg"
              alt="Diagnostic imaging equipment at Evidence Based Medical Diagnostic Centre"
              title="Diagnostic Imaging Equipment"
              sizes="(max-width: 640px) 66vw, 380px"
              priority
              className="col-span-8 h-72 rounded-3xl shadow-lg sm:h-80"
            />

            <div className="col-span-4 flex flex-col gap-4">
              <HeroMediaCard
                src="/images/hero/team.jpg"
                alt="Medical professionals supporting diagnostic workflows"
                title="Medical Professionals"
                sizes="(max-width: 640px) 33vw, 190px"
                className="min-h-[8.5rem] flex-1 rounded-2xl"
              />
              <HeroMediaCard
                src="/images/hero/lab.jpg"
                alt="Diagnostic laboratory testing environment"
                title="Laboratory Environment"
                sizes="(max-width: 640px) 33vw, 190px"
                className="min-h-[8.5rem] flex-1 rounded-2xl"
              />
            </div>
          </div>

          {floatingBadges.map(({ label, icon: Icon, position }, idx) => (
            <motion.div
              key={label}
              initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.2 + idx * 0.1 }}
              className={`absolute ${position} hidden items-center gap-2 rounded-2xl border border-border bg-white/95 px-3.5 py-2 text-xs font-semibold text-foreground shadow-md backdrop-blur-sm sm:flex`}
            >
              <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

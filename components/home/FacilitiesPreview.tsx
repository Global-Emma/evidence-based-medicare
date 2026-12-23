// src/components/home/FacilitiesPreview.tsx
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { facilitiesList } from "@/data/facilities";

export function FacilitiesPreview() {
  return (
    <section className="border-t border-border bg-mint-bg/40 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Facilities Preview"
            title="Purpose-Designed Diagnostic Facilities."
          />
          <Link
            href="/facilities"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            View All 7 Rooms
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facilitiesList.map((room, i) => (
            <Link
              key={room.id}
              href="/facilities"
              className={`group relative flex min-h-44 flex-col justify-end overflow-hidden rounded-2xl border border-border bg-primary-dark p-5 text-white transition hover:-translate-y-1 ${
                i === 0 ? "sm:col-span-2" : ""
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
              <div className="relative z-10">
                <h3 className="text-base font-bold">{room.name}</h3>
                <p className="mt-1 text-xs text-white/85">{room.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

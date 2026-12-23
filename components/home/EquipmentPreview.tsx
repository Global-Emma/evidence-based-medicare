// src/components/home/EquipmentPreview.tsx
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { equipmentList } from "@/data/equipment";

const previewIds = [
  "agfa-digitizer",
  "agfa-printer",
  "amx4-plus",
  "siemens-x300",
  "haematology-analyzer",
  "finecare",
];

export function EquipmentPreview() {
  const featured = equipmentList.filter((item) => previewIds.includes(item.id));

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Equipment Preview"
          title="Technology Supporting Better Diagnostics."
        />
        <Link
          href="/equipment"
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-border bg-white px-5 py-2.5 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary"
        >
          Explore Our Equipment
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-10 flex gap-5 overflow-x-auto pb-4">
        {featured.map((item) => (
          <article
            key={item.id}
            className="w-72 shrink-0 rounded-2xl border border-border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-primary/40"
          >
            <div className="flex h-36 items-center justify-center rounded-xl bg-mint-bg/70 px-3 text-center text-xs text-muted">
              {item.imageSrc}
            </div>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-primary">
              {item.category}
            </p>
            <h3 className="mt-1 text-base font-bold text-foreground">{item.name}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

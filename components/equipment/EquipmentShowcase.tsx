// src/components/equipment/EquipmentShowcase.tsx
"use client";

import { useState } from "react";
import { equipmentList } from "@/data/equipment";
import Image from "next/image";

const categories = ["All", "Radiology & Imaging", "Laboratory Analyzers", "Support & Storage"] as const;

export function EquipmentShowcase() {
  const [selected, setSelected] = useState<(typeof categories)[number]>("All");
  const filtered = selected === "All" ? equipmentList : equipmentList.filter((e) => e.category === selected);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              selected === cat ? "bg-primary text-white" : "border border-border bg-white text-foreground hover:border-primary"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
  {filtered.map((item) => (
    <article
      key={item.id}
      className="group overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
    >
      <div className="relative h-48 w-full overflow-hidden bg-surface">
        <Image
          src={item.imageSrc}
          alt={item.name}
          fill
          loading="lazy"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/35 via-transparent to-transparent" />
        <span className="relative z-10 m-3 inline-block rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary backdrop-blur-sm">
          {item.category}
        </span>
      </div>

      <div className="p-5">
        <h2 className="text-lg font-bold text-foreground">{item.name}</h2>
        <p className="mt-1.5 text-sm text-muted">{item.description}</p>
      </div>
    </article>
  ))}
</div>
    </div>
  );
}

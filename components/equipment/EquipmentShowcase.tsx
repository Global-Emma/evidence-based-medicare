// src/components/equipment/EquipmentShowcase.tsx
"use client";

import { useState } from "react";
import { equipmentList } from "@/data/equipment";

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
          <article key={item.id} className="group overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex h-44 flex-col items-center justify-center bg-surface p-4 text-center">
              <span className="rounded-full bg-mint-bg px-3 py-1 text-xs font-semibold text-primary">{item.category}</span>
              <p className="mt-2 text-xs text-muted">Placeholder asset: {item.imageSrc}</p>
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

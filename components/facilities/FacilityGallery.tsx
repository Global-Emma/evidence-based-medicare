// src/components/facilities/FacilityGallery.tsx
"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { facilitiesList, type FacilityItem } from "@/data/facilities";

export function FacilityGallery() {
  const [active, setActive] = useState<FacilityItem | null>(null);

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {facilitiesList.map((room, idx) => (
          <button
            key={room.id}
            type="button"
            onClick={() => setActive(room)}
            className={`group overflow-hidden rounded-2xl border border-border bg-white text-left shadow-sm transition hover:-translate-y-1 ${
              idx === 0 ? "sm:col-span-2" : ""
            }`}
          >
            <div className="flex h-56 flex-col items-center justify-center bg-mint-bg/70 p-6 text-center transition group-hover:bg-mint-bg">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">Clinic Photo Placeholder</span>
              <span className="mt-1 text-xs text-muted">{room.imageSrc}</span>
            </div>
            <div className="p-5">
              <h2 className="text-lg font-bold text-foreground">{room.name}</h2>
              <p className="mt-1 text-sm text-muted">{room.description}</p>
            </div>
          </button>
        ))}
      </div>

      {active && (
        <div role="dialog" aria-modal="true" aria-label={active.name} className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-foreground">{active.name}</h3>
                <p className="mt-1 text-sm text-muted">{active.description}</p>
              </div>
              <button type="button" onClick={() => setActive(null)} aria-label="Close lightbox" className="rounded-lg border border-border p-1.5">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 flex h-60 items-center justify-center rounded-xl bg-surface text-xs text-muted">
              Awaiting official photograph: {active.imageSrc}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// src/components/services/ServicesDirectory.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { serviceCategories, type ServiceCategoryData } from "@/data/services";

function CategorySection({ category }: { category: ServiceCategoryData }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id={category.id} className="scroll-mt-24 space-y-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-2xl font-bold text-foreground">{category.title}</h2>
        <p className="mt-1 text-sm text-muted">{category.subtitle}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {category.items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.title} className="rounded-2xl border border-border bg-white p-5 shadow-sm">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-start justify-between gap-4 text-left"
              >
                <div>
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted">{item.summary}</p>
                </div>
                {item.details && (
                  <ChevronDown className={`mt-1 h-4 w-4 shrink-0 text-primary transition ${isOpen ? "rotate-180" : ""}`} />
                )}
              </button>
              {item.details && isOpen && (
                <ul className="mt-3 list-disc space-y-1 border-t border-border/70 pl-5 pt-3 text-sm text-foreground/90">
                  {item.details.map((d) => <li key={d}>{d}</li>)}
                </ul>
              )}
            </div>
          );
        })}
      </div>

      <div>
        <Link
          href={`/appointment?service=${encodeURIComponent(category.title)}`}
          className="inline-flex rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark"
        >
          Enquire About This Service
        </Link>
      </div>
    </section>
  );
}

export function ServicesDirectory() {
  return (
    <div className="space-y-16">
      <div className="flex flex-wrap gap-2">
        {serviceCategories.map((cat) => (
          <a key={cat.id} href={`#${cat.id}`} className="rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-foreground hover:border-primary hover:text-primary">
            {cat.title}
          </a>
        ))}
      </div>
      {serviceCategories.map((cat) => (
        <CategorySection key={cat.id} category={cat} />
      ))}
    </div>
  );
}

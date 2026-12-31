"use client";

import { useState } from "react";
import BrandCard from "@/components/ui/BrandCard";
import { brands, type BrandCategory } from "@/lib/brands";

const filters: { label: string; category?: BrandCategory }[] = [
  { label: `All ${brands.length}` },
  { label: "Beauty", category: "Beauty & Personal Care" },
  { label: "Nutrition", category: "Nutrition & Wellness" },
  { label: "Food & drinks", category: "Food & Hospitality" },
];

export default function BrandPortfolio() {
  const [pick, setPick] = useState(0);
  const [used, setUsed] = useState(false);
  const shown = brands.filter((b) => !filters[pick].category || b.category === filters[pick].category);

  return (
    <section className="section bg-mist" aria-labelledby="brands-title">
      <div className="wrap">
        <p data-reveal className="eyebrow">Brand portfolio</p>
        <h2 id="brands-title" data-reveal>Distinct brands, built for real consumer needs.</h2>
        <p data-reveal className="lede mt-4">Explore our planned Indian portfolio across personal care, wellness, food and beverages.</p>
        <div data-reveal role="group" aria-label="Filter brands" className="mt-6 flex flex-wrap gap-2">
          {filters.map((f, i) => (
            <button key={f.label} type="button" aria-pressed={pick === i} onClick={() => { setPick(i); setUsed(true); }}
              className={`z-fill min-h-11 rounded-full px-5 font-menu text-[0.9375rem] font-semibold ring-1 transition-colors duration-500 ${pick === i ? "bg-navy text-white ring-navy" : "bg-white ring-[#a9c0c4] [--fill:var(--color-mist-deep)]"}`}>{f.label}</button>
          ))}
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {shown.map((b, i) => (
            <li key={`${pick}-${b.slug}`} data-reveal={used ? undefined : ""} className={used ? "fade-up" : ""} style={{ "--i": i % 4, ...(used && { "--intro": "0s", "--d": `${i * 0.07}s` }) } as React.CSSProperties}><BrandCard brand={b} /></li>
          ))}
        </ul>
        <p role="status" className="mt-6 text-[0.9375rem] text-slate">Showing {shown.length === brands.length ? `all ${brands.length}` : shown.length} planned {shown.length === 1 ? "brand" : "brands"}. Images are brand previews, not final products.</p>
      </div>
    </section>
  );
}

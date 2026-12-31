"use client";

import { useEffect, useState } from "react";
import BrandCard from "@/components/ui/BrandCard";
import { brandCategories, brands } from "@/lib/brands";

export default function BrandDirectory() {
  const [cat, setCat] = useState<string>("All");
  const shown = brands.filter((b) => cat === "All" || b.category === cat);

  // A menu link to a brand must work even when a filter is hiding it.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const hash = (e.target as Element).closest?.<HTMLAnchorElement>('a[href*="/brands/#"]')?.hash.slice(1);
      if (!hash || document.getElementById(hash)) return;
      setCat("All");
      requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView()));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <section className="section" aria-labelledby="dir-title">
      <div className="wrap">
        <h2 id="dir-title" className="sr-only">Brand directory</h2>
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2.5">
          {["All", ...brandCategories].map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}
              className={`z-fill min-h-11 rounded-[10px] px-5 font-semibold ring-1 transition-colors duration-300 ${cat === c ? "bg-navy text-white ring-navy" : "ring-line [--fill:var(--color-mist-deep)]"}`}>
              {c === "All" ? "All brands" : c}
            </button>
          ))}
        </div>
        <p role="status" className="mt-5 text-slate">Showing {shown.length} {shown.length === 1 ? "brand" : "brands"}, all planned.</p>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {shown.map((b, i) => (
            <li key={`${cat}-${b.slug}`} className={cat === "All" ? "" : "fade-up"} style={{ "--intro": "0s", "--d": `${i * 0.06}s` } as React.CSSProperties}><BrandCard brand={b} id={b.slug} /></li>
          ))}
        </ul>
        <p className="mt-6 text-[0.9375rem] text-slate">Images are brand previews, not final products or packaging.</p>
      </div>
    </section>
  );
}

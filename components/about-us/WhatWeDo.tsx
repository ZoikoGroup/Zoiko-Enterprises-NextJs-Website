import { ChevronRight } from "lucide-react";
import Link from "next/link";
import Photo from "@/components/ui/Photo";
import { brands } from "@/lib/brands";

const areas = [
  { photo: "shopper-comparing-products", title: "Consumer brands", body: "Beauty, personal care, cleansing, nutrition and differentiated food concepts.", who: "For customers, retailers and category partners" },
  { photo: "designer-reviewing-product-sample", title: "Product development", body: "Concept testing, brand architecture, experience and specification work.", who: "For brand owners, partner developers and consumers" },
  { photo: "developers-at-screens", title: "Technology and digital", body: "Software, product and digital operating support, as assigned by the relevant Group company.", who: "For operating teams, partners and digital customers" },
  { photo: "forklift-loading-pallet", title: "Manufacturing and supply", body: "Qualification and coordination of suitable third-party partners.", who: "For manufacturers and suppliers" },
  { photo: "container-port-across-water", title: "Trade and distribution", body: "Partner channels, India market pathways, and export readiness once eligible.", who: "For retailers, distributors and international partners" },
];
/** One line per brand, by slug. Photos are named brand-<slug>. */
const lines: Record<string, string> = {
  "dermisque": "Premium skincare",
  "kallyv": "Sun protection and photoprotection skincare",
  "zoikoderm": "Skin cleansing: bar and liquid soaps, lotions and care",
  "supremo-nutrition": "Nutrition and wellness products",
  "noxx-caribbean-taste": "Caribbean-inspired food experiences",
  "noxx-patties": "Caribbean-inspired patties, primarily ready to eat",
  "noxx-chicken": "Chicken-based quick-service dining",
  "gingernoxx": "Ginger-led beverage concept",
};

export default function WhatWeDo() {
  return (
    <section id="what-we-do" className="section" aria-labelledby="do-title">
      <div className="wrap">
        <h2 id="do-title" data-reveal>What we do, and who it is for</h2>
        <div className="mt-11 grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,40%)] lg:gap-16">
          <ul className="grid content-start gap-7 lg:pt-3.5">
            {areas.map((a) => (
              <li key={a.title} data-reveal className="photo-frame grid grid-cols-[104px_1fr] items-center gap-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                <div className="aspect-[150/124] self-start overflow-hidden rounded-card"><Photo folder="about-us" name={a.photo} className="photo-zoom" /></div>
                <div>
                  <h3 className="text-[1.3125rem]">{a.title}</h3>
                  <p className="mt-1 text-[1rem] leading-normal text-slate">{a.body}</p>
                  <p className="mt-1 text-[1rem] leading-normal font-medium text-emerald">{a.who}</p>
                </div>
              </li>
            ))}
          </ul>
          <div data-reveal className="self-start rounded-3xl bg-mist p-6 sm:p-9">
            <h3 className="text-[1.625rem]">Eight planned brands</h3>
            <p className="mt-1.5 text-slate">All are planned and not yet on sale. Photos show the category, not final products.</p>
            <ul className="mt-4">
              {brands.map((b) => (
                <li key={b.slug} className="flex min-h-[83px] items-center gap-4 border-t border-line py-2.5">
                  <Photo folder="about-us" name={`brand-${b.slug}`} className="!size-[60px] shrink-0 rounded-full" />
                  <div>
                    <p className="font-menu text-[1.0625rem] leading-snug font-bold">{b.name}</p>
                    <p className="text-[0.9375rem] leading-snug text-slate">{lines[b.slug] ?? b.concept}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link href="/brands/" className="btn btn-primary mt-4 w-full">View All Brands<ChevronRight size={18} strokeWidth={2.5} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

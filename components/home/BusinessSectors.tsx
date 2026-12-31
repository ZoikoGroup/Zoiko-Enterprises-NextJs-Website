import { ChevronRight } from "lucide-react";
import Link from "next/link";
import Photo from "@/components/ui/Photo";

const sectors = [
  { slug: "beauty-personal-care", name: "Beauty & Personal Care", body: "Skincare, sun care and cleansing", photo: "woman-with-skincare-serum" },
  { slug: "nutrition-wellness", name: "Nutrition & Wellness", body: "Everyday nutrition and wellness", photo: "woman-holding-supplement-bottle" },
  { slug: "food-hospitality", name: "Food & Hospitality", body: "Ready-to-eat, quick service and beverages", photo: "pastry-with-glazed-sausages" },
  { slug: "technology-digital", name: "Technology & Digital", body: "Product engineering and digital operations", photo: "software-developer-at-desk" },
  { slug: "trade-distribution", name: "Trade & Distribution", body: "Partner, market access and distribution routes", photo: "stacked-shipping-containers" },
];

export default function BusinessSectors() {
  return (
    <section className="section" aria-labelledby="sectors-title">
      <div className="wrap">
        <p data-reveal className="eyebrow">Discover our businesses</p>
        <h2 id="sectors-title" data-reveal>Different sectors. One commercially focused platform.</h2>
        <ul className="mt-9 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-6 lg:grid-cols-5">
          {sectors.map((s, i) => (
            <li key={s.slug} data-reveal="mask" style={{ "--i": i } as React.CSSProperties} className="h-[280px] last:col-span-2 last:h-[220px] sm:h-[360px] sm:last:h-[300px] md:last:h-[360px] lg:!h-[clamp(380px,32vw,440px)] md:col-span-2 md:nth-[n+4]:col-span-3 lg:!col-span-1">
              <Link href={`/businesses/#${s.slug}`} className="photo-card on-dark relative block h-full rounded-card bg-navy-deep text-white">
                <Photo name={s.photo} className="photo-zoom absolute inset-0 object-[50%_30%]" />
                <span className="absolute inset-0 bg-[linear-gradient(to_top,rgb(8_49_73/0.97)_12%,rgb(8_49_73/0.78)_32%,transparent_62%)]" />
                <span className="go absolute top-4 right-4 bg-navy text-white"><ChevronRight size={18} strokeWidth={2.5} aria-hidden="true" /></span>
                <span className="photo-text absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <span className="block font-menu text-[1.125rem] leading-tight font-bold sm:text-[1.25rem]">{s.name}</span>
                  <span className="mt-2 block text-[0.9375rem] leading-snug text-[#dbe8ee]">{s.body}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

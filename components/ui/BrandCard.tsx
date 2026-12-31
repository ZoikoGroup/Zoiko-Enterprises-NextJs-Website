import Photo from "@/components/ui/Photo";
import type { Brand } from "@/lib/brands";

/** Planned brands have no published page, so the card is deliberately not a link. */
export default function BrandCard({ brand, id }: { brand: Brand; id?: string }) {
  return (
    <article id={id} className="photo-card group flex h-full scroll-mt-6 flex-col rounded-card bg-white ring-1 ring-line target:ring-2 target:ring-emerald">
      <div className="relative aspect-[4/3] overflow-hidden bg-mist-deep">
        <Photo name={brand.photo} alt={`${brand.name} website design preview`} className="photo-zoom object-top" />
      </div>
      <div className="flex grow flex-col items-start p-3.5 sm:p-5">
        <p className="text-[0.8125rem] leading-snug text-slate sm:text-[0.9375rem]">{brand.slug === "gingernoxx" ? "Food & beverages" : brand.category.replace(/& (.)(.*)/, (_, a, rest) => `& ${a.toLowerCase()}${rest.toLowerCase()}`)}</p>
        <h3 className="mt-1 text-[1.125rem] sm:text-[1.3125rem]">{brand.name}</h3>
        <p className="mt-2 mb-4 text-[0.875rem] leading-normal text-slate sm:text-[0.9375rem]">{brand.detail}</p>
        <p className="mt-auto flex items-center gap-2 font-menu text-[0.9375rem] font-semibold text-emerald"><span aria-hidden="true" className="size-3 rounded-full border-2 border-current transition-colors duration-500 group-hover:bg-current" />{brand.status}</p>
      </div>
    </article>
  );
}

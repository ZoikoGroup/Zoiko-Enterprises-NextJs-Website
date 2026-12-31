import Picture from "@/components/ui/Picture";
import ArrowLink from "@/components/ui/ArrowLink";
import type { ArtName } from "@/lib/artwork";
import { businesses } from "@/lib/businesses";

export default function SectorList() {
  return (
    <div className="wrap section grid gap-20 lg:gap-28">
      {businesses.map((b, i) => {
        const consumer = i < 3;
        return (
          <section key={b.slug} id={b.slug} aria-labelledby={`${b.slug}-t`} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
            <div data-reveal="photo" className={`aspect-[4/3] overflow-clip rounded-card ${i % 2 ? "lg:order-2" : ""}`}>
              <Picture name={b.image as ArtName} alt={b.alt} sizes="(min-width: 1024px) 620px, 100vw" />
            </div>
            <div data-reveal>
              <h2 id={`${b.slug}-t`}>{b.name}</h2>
              <p className="lede mt-5">{b.body}</p>
              <dl className="mt-7 border-t border-line">
                <div className="grid gap-1 border-b border-line py-4 sm:grid-cols-[130px_1fr]"><dt className="text-slate">Portfolio</dt><dd className="font-semibold">{b.portfolio.join(", ")}</dd></div>
                <div className="grid gap-1 border-b border-line py-4 sm:grid-cols-[130px_1fr]"><dt className="text-slate">For</dt><dd className="font-semibold">{b.serves}</dd></div>
                <div className="grid gap-1 border-b border-line py-4 sm:grid-cols-[130px_1fr]"><dt className="text-slate">Status</dt><dd><span className="tag">{consumer ? "Planned brands" : i === 3 ? "Confirmed per service" : "Planned pathways"}</span></dd></div>
              </dl>
              <div className="mt-4">{consumer ? <ArrowLink href="/brands/">See the brands</ArrowLink> : <ArrowLink href={`/partnerships/?purpose=${i === 3 ? "technology" : "retail"}#enquiry`}>Discuss a partnership</ArrowLink>}</div>
            </div>
          </section>
        );
      })}
    </div>
  );
}

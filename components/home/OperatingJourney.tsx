import { ChevronRight, PencilRuler, RefreshCw, Rocket, Search, ShieldCheck } from "lucide-react";
import Link from "next/link";
import Photo from "@/components/ui/Photo";

const stages = [
  { title: "Understand", body: "Listen to consumers, partners and local market needs.", photo: "businesswoman-using-tablet", icon: Search },
  { title: "Develop", body: "Shape the product, the brand and the digital experience.", photo: "product-design-review-monitor", icon: PencilRuler },
  { title: "Validate", body: "Check quality, compliance and commercial fit before release.", photo: "app-wireframe-planning", icon: ShieldCheck },
  { title: "Launch", body: "Go to market with ready partners and clear information.", photo: "delivery-truck-on-road", icon: Rocket },
  { title: "Improve", body: "Learn from feedback and refine what we offer.", photo: "architect-with-building-model", icon: RefreshCw },
];

export default function OperatingJourney() {
  return (
    <section className="section" aria-labelledby="journey-title">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div data-reveal>
            <p className="eyebrow">Operating journey</p>
            <h2 id="journey-title">From insight to execution.</h2>
            <p className="lede mt-4">How we intend to take an idea to market, one stage at a time.</p>
          </div>
          <div data-reveal><Link href="/operations/" className="text-link">More about our operations<ChevronRight size={18} strokeWidth={2.5} aria-hidden="true" /></Link></div>
        </div>
        <ol className="mt-10 grid gap-y-8 lg:grid-cols-5 lg:gap-x-5">
          {stages.map(({ title, body, photo, icon: Icon }, i) => (
            <li key={title} data-reveal="stage" style={{ "--i": i } as React.CSSProperties} className="stage grid grid-cols-[44%_1fr] gap-x-5 sm:grid-cols-[260px_1fr] lg:block">
              <div className="photo-frame aspect-[241/190] self-start overflow-hidden rounded-card bg-mist-deep"><Photo name={photo} className="photo-zoom" /></div>
              <div>
                <div aria-hidden="true" className="flex items-center gap-2 lg:mt-3">
                  <span className="stage-icon grid size-11 shrink-0 place-items-center rounded-xl bg-saffron-light text-navy-deep"><Icon size={21} strokeWidth={2.2} /></span>
                  <span className="stage-line h-[3px] grow rounded-full bg-[linear-gradient(to_right,var(--from),var(--to))]" style={{ "--from": `color-mix(in oklab, #0d7e56 ${i * 25}%, #df8a20)`, "--to": `color-mix(in oklab, #0d7e56 ${Math.min(100, i * 25 + 25)}%, #df8a20)` } as React.CSSProperties} />
                </div>
                <h3 className="mt-3 text-[1.3125rem] lg:mt-4">{title}</h3>
                <p className="mt-1.5 max-w-[34ch] text-[0.9375rem] leading-normal text-slate">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

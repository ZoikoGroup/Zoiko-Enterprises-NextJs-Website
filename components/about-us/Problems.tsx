import { ChevronRight } from "lucide-react";
import Photo from "@/components/ui/Photo";

const rows = [
  { photo: "pen-on-design-sketches-wide", title: "Ideas stall between concept and market", why: "Design, production, marketing and distribution are disconnected.", how: "One connected path: discover, design, source or build, validate, launch, improve." },
  { photo: "man-using-tablet-at-desk", title: "Products miss local preferences", why: "International concepts may not fit Indian climates, languages, habits, price sensitivity or distribution.", how: "Consumer-led adaptation, local research and market-specific communication." },
  { photo: "team-whiteboard-session", title: "Partners lack one accountable contact", why: "Multiple vendors create fragmented ownership and repeated handovers.", how: "Defined partnership routes, responsibilities, quality checkpoints and escalation." },
  { photo: "packaged-vegetables-on-shelf", title: "Brands blur together", why: "Overlapping brands confuse consumers and channels.", how: "Distinct categories and clearly different value propositions for all eight brands." },
  { photo: "hand-using-tablet", title: "Digital and physical work are disconnected", why: "Poor data and workflow handoffs slow market learning.", how: "Technology-enabled planning, workflows and measurement where deployed." },
  { photo: "professional-holding-clipboard", title: "Unsupported claims weaken trust", why: "Buyers and institutions cannot verify origin, quality, safety or responsibility.", how: "Evidence-checked public claims, traceability requirements and truthful availability labels." },
  { photo: "delivery-truck-on-road", title: "Market access is fragmented", why: "Smaller partners may struggle to reach suitable retailers or routes to market.", how: "Targeted manufacturing, supply, retail, distributor and strategic-alliance pathways." },
];

export default function Problems() {
  return (
    <section id="problems" className="section" aria-labelledby="problems-title">
      <div className="wrap">
        <div data-reveal>
          <h2 id="problems-title">Problems we intend to solve</h2>
          <p className="lede mt-4 max-w-[62ch]">Seven gaps we see between good ideas and real customers, and how we plan to respond to each.</p>
        </div>
        <ul className="mt-11 border-t-2 border-line">
          {rows.map((r) => (
            <li key={r.title} data-reveal className="photo-frame group grid items-center gap-x-6 gap-y-5 border-b-2 border-line py-5 sm:grid-cols-[200px_1fr] lg:grid-cols-[200px_minmax(0,1fr)_45px_minmax(0,1fr)] lg:gap-x-9">
              <div className="aspect-[200/140] overflow-hidden rounded-card max-sm:max-w-[260px]"><Photo folder="about-us" name={r.photo} className="photo-zoom" /></div>
              <div>
                <h3 className="text-[1.375rem]">{r.title}</h3>
                <p className="mt-1.5 max-w-[50ch] text-slate">{r.why}</p>
              </div>
              <span aria-hidden="true" className="hidden size-[45px] place-items-center rounded-full bg-saffron-light text-navy-deep transition-transform duration-700 ease-smooth group-hover:translate-x-1.5 lg:grid"><ChevronRight size={20} strokeWidth={2.5} /></span>
              <div className="sm:col-start-2 lg:col-start-auto">
                <p className="font-menu text-[0.9375rem] font-semibold text-emerald">Our intended response</p>
                <p className="font-menu text-[1.0625rem] font-medium text-navy-deep">{r.how}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

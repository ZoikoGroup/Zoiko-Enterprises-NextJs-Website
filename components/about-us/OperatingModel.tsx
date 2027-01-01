import { ChevronRight, Factory, PencilRuler, RefreshCw, Rocket, Search, ShieldCheck } from "lucide-react";
import Link from "next/link";
import Photo from "@/components/ui/Photo";

const stages = [
  { title: "Understand", body: "Customer need, market gap, channel and context.", check: "A documented problem and target audience.", photo: "businesswoman-reading-tablet", icon: Search },
  { title: "Design", body: "Brand proposition, product or service requirements and regulatory mapping.", check: "A reviewed concept and its requirements.", photo: "pen-on-design-sketches", icon: PencilRuler },
  { title: "Source / Build", body: "Qualified manufacturers, technology development and suppliers.", check: "Contracts, owners, specifications and vendor checks.", photo: "stainless-steel-pipework", icon: Factory },
  { title: "Validate", body: "Safety, product quality, experience and commercial feasibility.", check: "Recorded tests, supported claims and regulatory authorization.", photo: "gloved-hands-in-laboratory", icon: ShieldCheck },
  { title: "Launch", body: "Channel readiness, customer communication and service responsibility.", check: "Approved packaging, legal terms and support readiness.", photo: "hands-passing-parcels", icon: Rocket },
  { title: "Improve", body: "Listen, measure, correct and adapt.", check: "Feedback loops and controlled change records.", photo: "reviewing-printed-charts", icon: RefreshCw },
];
/** Saffron at the first stage, emerald by the last. */
const tone = (i: number) => `color-mix(in oklab, #0d7e56 ${Math.round((i / stages.length) * 100)}%, #df8a20)`;

export default function OperatingModel() {
  return (
    <section id="operating-model" className="section" aria-labelledby="model-title">
      <div className="wrap">
        <div data-reveal>
          <p className="eyebrow">Operating model</p>
          <h2 id="model-title">How ideas become market-ready</h2>
          <p className="lede mt-4 max-w-[64ch]">Six stages, each designed around a checkpoint before the next one begins.</p>
        </div>
        <ol className="mt-11 grid gap-x-5 gap-y-10 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
          {stages.map(({ title, body, check, photo, icon: Icon }, i) => (
            <li key={title} data-reveal="stage" style={{ "--i": i } as React.CSSProperties} className="stage flex flex-col">
              <div className="aspect-[16/9] overflow-hidden rounded-card sm:aspect-[204/166]"><Photo folder="about-us" name={photo} className="photo-zoom" /></div>
              <div aria-hidden="true" className="mt-2 flex items-center gap-2">
                <span className="stage-icon grid size-[46px] shrink-0 place-items-center rounded-[14px] bg-saffron-light text-navy-deep"><Icon size={22} strokeWidth={2.2} /></span>
                <span className="stage-line h-1 grow rounded-full bg-[linear-gradient(to_right,var(--from),var(--to))]" style={{ "--from": tone(i), "--to": tone(i + 1) } as React.CSSProperties} />
              </div>
              <h3 className="mt-3 text-[1.3125rem]">{title}</h3>
              <p className="mt-1.5 mb-5 text-[1rem] leading-normal text-navy-deep">{body}</p>
              <div className="mt-auto rounded-xl bg-mist p-3.5">
                <p className="font-menu text-[0.9375rem] font-semibold text-emerald">Checkpoint</p>
                <p className="text-[0.9375rem] leading-normal text-navy-deep">{check}</p>
              </div>
            </li>
          ))}
        </ol>
        <div data-reveal className="mt-9 flex flex-col justify-between gap-4 lg:flex-row lg:items-center lg:gap-16">
          <p className="max-w-[78ch] text-slate">Our intended model may involve qualified third-party production partners. We do not claim to own or operate factories.</p>
          <Link href="/operations/" className="text-link shrink-0 font-menu">More about our operations<ChevronRight size={18} strokeWidth={2.5} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

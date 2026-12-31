import { ArrowRight } from "lucide-react";

const rows = [
  ["Ideas stall between concept and market", "Design, production, marketing and distribution are disconnected.", "One integrated pathway: discover, design, source or build, validate, launch, improve."],
  ["Products do not fully fit local preferences", "International concepts may miss Indian climates, languages, habits, price sensitivity or distribution.", "Consumer-oriented adaptation, local research and market-specific communication."],
  ["Partners lack a clear accountable interface", "Multiple vendors create fragmented ownership and repeated handovers.", "Defined partnership routes, responsibilities, quality checkpoints and escalation."],
  ["Brand propositions are blurred", "Overlapping brands confuse consumers and channels.", "Distinct category architecture and a different value proposition for each of the eight brands."],
  ["Digital operations and physical products are disconnected", "Poor data and workflow handoffs slow market learning.", "Technology-enabled planning, operational workflows and measurement where deployed."],
  ["Trust is weakened by unsupported claims", "Buyers and institutions cannot verify origin, quality, safety or entity responsibility.", "Evidence-gated public claims, traceability requirements and truthful availability labels."],
  ["Market access is fragmented", "Smaller partners may struggle to reach suitable retailers or routes to market.", "Targeted manufacturing, supply, retail, distributor and strategic-alliance pathways."],
];

export default function Problems() {
  return (
    <section id="problems" className="section bg-mist" aria-labelledby="problems-title">
      <div className="wrap">
        <div data-reveal>
          <h2 id="problems-title">The problems we aim to solve</h2>
          <p className="lede mt-5">Seven real obstacles, and how we intend to respond to each one.</p>
        </div>
        <ul className="mt-12 border-t border-line">
          {rows.map(([p, why, how]) => (
            <li key={p} data-reveal className="group grid gap-x-10 gap-y-4 border-b border-line py-8 lg:grid-cols-[5fr_40px_6fr] lg:items-center">
              <div>
                <h3 className="text-[1.375rem]">{p}</h3>
                <p className="mt-2 max-w-[52ch] text-slate">{why}</p>
              </div>
              <ArrowRight size={28} aria-hidden="true" className="rotate-90 text-emerald transition-transform duration-700 ease-smooth lg:rotate-0 lg:group-hover:translate-x-2" />
              <p className="z-fill rounded-xl bg-white p-6 text-[1.0625rem] font-medium transition-colors duration-700 ease-smooth [--fill:var(--color-emerald)] group-hover:text-white group-hover:before:translate-x-0">
                <span className="sr-only">Our intended response: </span>{how}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import ArrowLink from "@/components/ui/ArrowLink";
import { corporateFacts as f } from "@/lib/site";

export default function Governance() {
  // Only verified facts are listed. Empty values in lib/site.ts are hidden.
  const facts = [
    ["Name", f.legalName || f.name], ["Group relationship", f.group], ["Location", f.location],
    ["Registered office", f.registeredOffice], ["CIN", f.cin], ["GSTIN", f.gstin],
  ].filter(([, v]) => v);
  return (
    <section id="governance" className="section on-dark bg-navy text-white" aria-labelledby="gov-title">
      <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div data-reveal>
          <h2 id="gov-title">Governance you can check</h2>
          <p className="lede mt-6">We aim to apply clear responsibilities, product-specific quality checks and transparent communications.</p>
          <p className="lede mt-4">We will judge progress by whether our products solve genuine needs, our partners understand their responsibilities, our teams make evidence-led decisions, and our customers can access accurate information and dependable channels.</p>
          <div className="mt-6 flex flex-wrap gap-x-8"><ArrowLink href="/responsibility/#quality">Quality and product safety</ArrowLink><ArrowLink href="/privacy/">Privacy notice</ArrowLink></div>
        </div>
        <div data-reveal className="self-start rounded-card bg-white p-7 text-navy lg:p-10">
          <h3 className="text-[1.5rem]">Corporate facts</h3>
          <dl className="mt-5">
            {facts.map(([k, v]) => <div key={k} className="grid gap-1 border-t border-line py-4 sm:grid-cols-[170px_1fr]"><dt className="text-slate">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
            <div className="grid gap-1 border-t border-line pt-4 sm:grid-cols-[170px_1fr]"><dt className="text-slate">Official contact</dt><dd className="[&_a]:text-emerald"><ArrowLink href="/contact/" className="inline-flex items-center gap-2 font-semibold underline underline-offset-4">Contact page</ArrowLink></dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}

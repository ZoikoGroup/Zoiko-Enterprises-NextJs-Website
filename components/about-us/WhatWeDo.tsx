import ArrowLink from "@/components/ui/ArrowLink";
import { brandCategories, brands } from "@/lib/brands";

const areas = [
  ["Consumer brands", "Beauty, personal care, cleansing, nutrition and differentiated food concepts.", "Customers, retailers and category partners"],
  ["Product development", "Concept testing, brand architecture, experience and specification work.", "Brand owners, partner developers and consumers"],
  ["Technology and digital", "Software, product and digital operating support, as assigned by the relevant Group contracting entity.", "Operating teams, partners and digital customers"],
  ["Manufacturing and supply", "Qualification and coordination of suitable third-party partners.", "Manufacturers and suppliers"],
  ["Trade and distribution", "Partner channels, India market pathways, and export readiness when actual eligibility exists.", "Retailers, distributors and international partners"],
];

export default function WhatWeDo() {
  return (
    <section id="what-we-do" className="section" aria-labelledby="do-title">
      <div className="wrap grid gap-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
        <div>
          <h2 id="do-title" data-reveal>What we intend to do, and who benefits</h2>
          <dl className="mt-10 border-t border-line">
            {areas.map(([t, d, who]) => (
              <div key={t} data-reveal className="grid gap-x-8 gap-y-2 border-b border-line py-6 sm:grid-cols-[200px_1fr]">
                <dt className="text-[1.1875rem] leading-snug font-semibold">{t}</dt>
                <dd className="text-slate">{d}<span className="mt-1.5 block text-[0.9375rem] font-medium text-navy">For {who.charAt(0).toLowerCase() + who.slice(1)}.</span></dd>
              </div>
            ))}
          </dl>
        </div>
        <div data-reveal className="self-start rounded-card bg-mist p-7 lg:sticky lg:top-32 lg:p-9">
          <div className="flex items-center justify-between gap-4"><h3 className="text-[1.5rem]">Eight planned brands</h3><span className="tag">All planned</span></div>
          {brandCategories.map((c) => (
            <div key={c} className="mt-6">
              <h4 className="font-semibold text-emerald-deep">{c}</h4>
              <ul className="mt-1.5">
                {brands.filter((b) => b.category === c).map((b) => (
                  <li key={b.slug} className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-line py-2"><span className="font-semibold">{b.name}</span><span className="text-[0.9375rem] text-slate">{b.concept}</span></li>
                ))}
              </ul>
            </div>
          ))}
          <div className="mt-5"><ArrowLink href="/brands/">View all brands</ArrowLink></div>
        </div>
      </div>
    </section>
  );
}

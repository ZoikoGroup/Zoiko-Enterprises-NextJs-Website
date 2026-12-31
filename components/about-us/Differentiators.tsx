const items = [
  ["India-first insight, Asia-ready", "Local market understanding combined with internationally informed product and digital thinking."],
  ["Integrated product and digital execution", "One business thesis bridges consumer products and modern operating tools."],
  ["Distinct brands", "Beauty, cleansing, nutrition and food propositions are explicitly separated."],
  ["Qualified partnerships", "Qualified partners can take part across manufacturing, supply, distribution and alliances."],
  ["Evidence before promotion", "A commitment to verifiable corporate, product, regulatory and quality claims."],
  ["Group ecosystem perspective", "Potential access to group expertise, without implying every group company is an India branch."],
];

export default function Differentiators() {
  return (
    <section id="differentiators" className="section" aria-labelledby="diff-title">
      <div className="wrap">
        <div data-reveal>
          <h2 id="diff-title" className="max-w-[20ch]">A differentiated model, designed for accountability.</h2>
          <p className="lede mt-5">These are deliberate operating commitments. We will let evidence and reliable delivery prove them.</p>
        </div>
        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map(([t, d], i) => (
            <li key={t} data-reveal style={{ "--i": i % 3 } as React.CSSProperties} className="z-fill group flex flex-col rounded-card bg-mist p-7 transition-colors duration-700 ease-smooth hover:text-white lg:min-h-[270px]">
              <span className="z-cut grid h-8 w-16 place-items-center bg-saffron-light font-bold text-navy-deep">{i + 1}</span>
              <h3 className="mt-10 text-[1.375rem] lg:mt-auto">{t}</h3>
              <p className="mt-2.5 text-slate transition-colors duration-700 ease-smooth group-hover:text-[#dbe8ee]">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

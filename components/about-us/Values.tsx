const values = [
  ["Consumer relevance", "Listen carefully and solve a clear, practical need."],
  ["Integrity", "Make only statements we can support."],
  ["Accountability", "Define owners, responsibilities and escalation points."],
  ["Cultural intelligence", "Respect India’s diversity and specific local conditions across Asia."],
  ["Partnership", "Build transparent, mutually useful relationships."],
  ["Continuous improvement", "Learn from testing, customer feedback and measured results."],
];

export default function Values() {
  return (
    <section className="bg-saffron-light text-navy-deep" aria-labelledby="values-title">
      <div className="wrap section grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
        <h2 id="values-title" data-reveal>Our values, in behavior</h2>
        <dl className="grid gap-x-12 sm:grid-cols-2">
          {values.map(([t, d]) => (
            <div key={t} data-reveal className="border-t border-navy-deep/35 py-6">
              <dt className="text-[1.375rem] leading-tight font-semibold tracking-[-0.02em]">{t}</dt>
              <dd className="mt-2">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

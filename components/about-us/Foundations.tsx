export default function Foundations() {
  return (
    <section id="purpose" className="section on-dark bg-navy text-white" aria-labelledby="purpose-title">
      <div className="wrap">
        <div data-reveal>
          <h2 id="purpose-title" className="text-[1.25rem] tracking-[-0.01em] text-saffron-light">Our Purpose</h2>
          <p className="mt-5 max-w-[24ch] text-[clamp(1.8rem,1rem+3.2vw,3.6rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance">
            To make meaningful ideas useful, accessible and responsibly delivered, connecting people, capabilities, brands and markets.
          </p>
        </div>
        <div className="mt-16 grid gap-5 lg:grid-cols-2">
          <Statement title="Our Mission">To develop, validate, commercialize and support distinctive consumer brands and technology-enabled businesses through India-first market insight, accountable partnerships and transparent operating standards.</Statement>
          <Statement title="Our Vision">To become a trusted India-based enterprise linking Asian ingenuity with global opportunity, recognized for relevant products, dependable partnerships and sustainable long-term value.</Statement>
        </div>
      </div>
    </section>
  );
}

function Statement({ title, children }: { title: string; children: string }) {
  return (
    <div data-reveal className="z-fill rounded-card bg-[#13506f] p-7 [--fill:var(--color-emerald)] lg:p-10">
      <h2 className="text-[1.25rem] tracking-[-0.01em] text-saffron-light">{title}</h2>
      <p className="mt-4 text-[1.1875rem] leading-relaxed">{children}</p>
    </div>
  );
}

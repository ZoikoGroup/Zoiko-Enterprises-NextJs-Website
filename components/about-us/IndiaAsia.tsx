const notes = [
  ["Languages", "We publish in English (India) first. Hindi, Kannada and other languages follow only with human editing."],
  ["Markets", "We research specific places and languages rather than treating a region as one audience."],
  ["Partners", "Local conditions shape how we choose channels, formats and responsibilities."],
];

export default function IndiaAsia() {
  return (
    <section id="india-asia" className="section bg-[#f7e7cd]" aria-labelledby="asia-title">
      <div className="wrap">
        <h2 id="asia-title" data-reveal className="max-w-[24ch]">Based in Bengaluru. Attentive to India’s diverse markets and wider Asian opportunities.</h2>
        <dl className="mt-12 grid gap-x-12 gap-y-8 lg:grid-cols-3">
          {notes.map(([t, d], i) => (
            <div key={t} data-reveal style={{ "--i": i } as React.CSSProperties} className="border-t border-navy/30 pt-5">
              <dt className="text-[1.375rem] font-semibold tracking-[-0.02em]">{t}</dt><dd className="mt-2 text-slate">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

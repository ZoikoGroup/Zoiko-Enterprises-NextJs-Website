import Photo from "@/components/ui/Photo";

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
    <section className="on-dark grid bg-emerald text-white lg:grid-cols-[5fr_7fr]" aria-labelledby="values-title">
      <div data-reveal="mask" className="photo-frame relative h-[clamp(320px,80vw,560px)] overflow-hidden lg:h-auto lg:min-h-[643px]">
        <Photo folder="about-us" name="developer-at-window-desk" alt="Developer working at a desk beside a window" className="photo-zoom absolute inset-0" />
      </div>
      <div className="px-5 py-16 sm:px-10 lg:max-w-[860px] lg:self-center lg:px-[clamp(40px,5vw,72px)] lg:py-20">
        <h2 id="values-title" data-reveal>Values you should see in our work</h2>
        <dl className="mt-9 grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {values.map(([t, d], i) => (
            <div key={t} data-reveal="line" style={{ "--i": i } as React.CSSProperties} className="line-top pt-5">
              <dt className="font-menu text-[1.3125rem] leading-snug font-bold">{t}</dt>
              <dd className="mt-1.5">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

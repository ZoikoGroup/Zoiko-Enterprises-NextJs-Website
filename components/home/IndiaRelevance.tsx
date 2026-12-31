import Photo from "@/components/ui/Photo";

const principles = [
  ["Local understanding", "Start with how people here actually live, shop and eat."],
  ["Accessible distribution", "Plan for the routes that reach consumers where they already buy."],
  ["Relevant formats", "Adapt sizes, textures and flavours to climate, habit and occasion."],
  ["Responsible communication", "Say only what a product can support, in language people use."],
];
const photos = [
  { name: "technology-professional-portrait", alt: "Man in a blazer speaking in front of screens of code", area: "row-span-2" },
  { name: "technology-team-at-monitors", alt: "Three colleagues working together at a row of monitors", area: "" },
  { name: "office-team-discussion", alt: "Three people talking around a small office table", area: "" },
];

export default function IndiaRelevance() {
  return (
    <section className="on-dark grid bg-emerald text-white lg:grid-cols-2" aria-labelledby="india-title">
      <div className="grid h-[clamp(340px,88vw,640px)] grid-cols-[3fr_2fr] grid-rows-2 gap-1 lg:h-auto lg:min-h-[640px]">
        {photos.map((p, i) => (
          <div key={p.name} data-reveal="mask" style={{ "--i": i * 1.5 } as React.CSSProperties} className={`photo-frame relative overflow-hidden bg-emerald-deep ${p.area}`}>
            <Photo name={p.name} alt={p.alt} className="photo-zoom absolute inset-0 object-[50%_25%]" />
          </div>
        ))}
      </div>
      <div className="px-5 py-16 sm:px-10 lg:max-w-[680px] lg:self-center lg:py-20 lg:pr-10 lg:pl-16">
        <h2 id="india-title" data-reveal className="lg:text-[clamp(1.9rem,2.7vw,2.5rem)]">Designed with India in mind. Ready to learn from diverse Asian markets.</h2>
        <dl className="mt-9 grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {principles.map(([t, d], i) => (
            <div key={t} data-reveal="line" style={{ "--i": i } as React.CSSProperties} className="line-top pt-4">
              <dt className="font-menu text-[1.1875rem] leading-snug font-bold">{t}</dt>
              <dd className="mt-1.5 text-[1rem] leading-normal">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

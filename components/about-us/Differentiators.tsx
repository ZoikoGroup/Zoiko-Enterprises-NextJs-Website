import Photo from "@/components/ui/Photo";

const items = [
  { photo: "night-market-skyline", title: "India-first, Asia-ready", body: "Local market understanding combined with internationally informed product and digital thinking." },
  { photo: "software-interface-on-dark-screen", title: "Brand and digital together", body: "One business approach that joins consumer products with modern operating tools." },
  { photo: "dried-fruit-slices", title: "Distinct brands", body: "Beauty, cleansing, nutrition and food propositions are kept clearly separate." },
  { photo: "forklift-loading-pallet-wide", title: "Qualified partnerships", body: "Qualified partners can take part across manufacturing, supply, distribution and alliances." },
  { photo: "developer-typing-at-desk", title: "Evidence before promotion", body: "A commitment to verifiable corporate, product, regulatory and quality claims." },
  { photo: "glass-office-towers", title: "Group ecosystem perspective", body: "Potential access to Group expertise, without presenting every Group company as an India branch." },
];

export default function Differentiators() {
  return (
    <section id="differentiators" className="section on-dark bg-navy text-white" aria-labelledby="diff-title">
      <div className="wrap">
        <div data-reveal>
          <p className="eyebrow">Why Zoiko Enterprises</p>
          <h2 id="diff-title">A differentiated model, designed for accountability.</h2>
          <p className="lede mt-4 max-w-[64ch]">These are commitments about how we work. We will support each one with evidence as our work progresses.</p>
        </div>
        <ol className="mt-11 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <li key={it.title} data-reveal="mask" style={{ "--i": i % 3 } as React.CSSProperties} className="photo-frame overflow-hidden rounded-[20px] bg-[#062b41]">
              <div className="aspect-[424/200] overflow-hidden"><Photo folder="about-us" name={it.photo} className="photo-zoom" /></div>
              <div className="relative px-[26px] pt-11 pb-8">
                <span className="absolute -top-[26px] left-[26px] grid size-[52px] place-items-center rounded-[14px] bg-saffron-light font-menu text-[1.5rem] leading-none font-extrabold text-navy-deep">{i + 1}</span>
                <h3 className="text-[1.375rem]">{it.title}</h3>
                <p className="mt-2 text-[#d5e3ea]">{it.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

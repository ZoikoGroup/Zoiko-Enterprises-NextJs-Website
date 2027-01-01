import Photo from "@/components/ui/Photo";

const rows = [
  {
    title: "Who we are", photo: "team-at-shared-desks", alt: "Team working at shared desks in an open-plan office",
    text: [
      "Zoiko Enterprises is an India-based business platform within the Zoiko Group ecosystem. We are building a portfolio of distinctive consumer brands and technology-enabled capabilities, with a focus on connecting good ideas to real market needs.",
      "From Bengaluru, our work is designed to bring product development, responsible partnerships, digital execution and commercial pathways together in one coherent operating model.",
    ],
  },
  {
    title: "Why we exist", photo: "video-call-planning-notes", alt: "Hand marking a book beside a laptop during a video call",
    text: [
      "Promising products and business ideas do not succeed through invention alone. They need consumer relevance, reliable development, appropriate partners, clear regulatory responsibility and routes to market.",
      "Zoiko Enterprises exists to help connect these disciplines, with India as a center of capability and learning and wider Asian and global markets as opportunities to be approached responsibly.",
    ],
  },
];

export default function WhoWeAre() {
  return (
    <section id="our-story" className="section" aria-label="Our story">
      <div className="wrap grid gap-14 lg:gap-[86px]">
        {rows.map((r, i) => (
          <div key={r.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-[86px]">
            <div data-reveal>
              <h2>{r.title}</h2>
              {r.text.map((t) => <p key={t} className="lede mt-4 !text-navy-deep">{t}</p>)}
            </div>
            <div data-reveal="mask" className={`photo-frame aspect-[617/430] overflow-hidden rounded-3xl ${i % 2 ? "lg:order-first" : ""}`}>
              <Photo folder="about-us" name={r.photo} alt={r.alt} className="photo-zoom" />
            </div>
          </div>
        ))}
        <div data-reveal className="on-dark relative isolate grid overflow-hidden rounded-3xl bg-navy text-white lg:grid-cols-[46%_1fr]">
          <div className="order-last flex items-end lg:order-none">
            <Photo folder="about-us" name="india-on-dotted-globe" alt="Dotted globe with India highlighted" className="!h-auto [mask-image:linear-gradient(to_right,black_95%,transparent)]" />
          </div>
          <div className="p-7 sm:p-10 lg:py-14 lg:pr-14 lg:pl-5">
            <h2>What success means</h2>
            <p className="lede mt-4 !text-white">We will judge progress by whether our products solve genuine needs, our partners understand their responsibilities, our teams make evidence-led decisions, and our customers can access accurate information and dependable channels.</p>
            <p className="lede mt-4 !text-white">We will not use unverified scale, awards, export statistics or certifications as substitutes for performance.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

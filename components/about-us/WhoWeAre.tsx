export default function WhoWeAre() {
  return (
    <section id="our-story" className="section" aria-label="Who we are">
      <div className="wrap grid gap-x-20 gap-y-14 lg:grid-cols-2">
        <div data-reveal>
          <h2>Who we are</h2>
          <p className="lede mt-6">Zoiko Enterprises is an India-based business platform within the Zoiko Group ecosystem. We are building a portfolio of distinctive consumer brands and technology-enabled capabilities, with a focus on connecting good ideas to real market needs.</p>
          <p className="lede mt-4">From Bengaluru, our work is designed to bring product development, responsible partnerships, digital execution and commercial pathways together in one coherent operating model.</p>
        </div>
        <div data-reveal style={{ "--i": 1 } as React.CSSProperties}>
          <h2>Why we exist</h2>
          <p className="lede mt-6">Promising products and business ideas do not succeed through invention alone. They need consumer relevance, reliable development, appropriate partners, clear regulatory responsibility and routes to market.</p>
          <p className="lede mt-4">Zoiko Enterprises exists to help connect these disciplines, with India as a center of capability and learning, and wider Asian and global markets as opportunities to be approached responsibly.</p>
        </div>
      </div>
    </section>
  );
}

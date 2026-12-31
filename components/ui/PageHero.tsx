/** Opening block for inner landing pages, with an optional artwork panel cut on the Z diagonal. */
export default function PageHero({ title, intro, children, visual }: { title: string; intro: string; children?: React.ReactNode; visual?: React.ReactNode }) {
  return (
    <section className="overflow-clip bg-mist">
      <div className={`wrap grid items-center gap-10 ${visual ? "lg:grid-cols-[1fr_minmax(0,46%)]" : ""}`}>
        <div className="py-14 lg:py-24">
          <h1><span className="rise"><span>{title}</span></span></h1>
          <p className="lede fade-up mt-6" style={{ "--d": "0.15s" } as React.CSSProperties}>{intro}</p>
          {children && <div className="fade-up mt-8 flex flex-wrap gap-3" style={{ "--d": "0.25s" } as React.CSSProperties}>{children}</div>}
        </div>
        {visual && (
          <div className="-mx-5 aspect-[16/10] overflow-clip lg:mx-0 lg:aspect-auto lg:h-full lg:min-h-[420px] lg:w-[calc(100%+max(0px,(100vw-1360px)/2)+40px)] lg:[clip-path:polygon(26%_0,100%_0,100%_100%,0_100%)]">
            <div className="settle h-full">{visual}</div>
          </div>
        )}
      </div>
    </section>
  );
}

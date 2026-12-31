type Block = { id?: string; title: string; body: React.ReactNode };

export default function LegalPage({ title, intro, blocks }: { title: string; intro: string; blocks: Block[] }) {
  return (
    <>
      <div className="bg-mist"><div className="wrap py-14 lg:py-20"><h1>{title}</h1><p className="lede mt-5">{intro}</p></div></div>
      <div className="wrap section grid max-w-[860px] gap-12">
        {blocks.map((b) => (
          <section key={b.title} id={b.id}>
            <h2 className="text-[1.625rem]">{b.title}</h2>
            <div className="mt-3 grid gap-4 text-slate [&_a]:font-semibold [&_a]:text-emerald [&_a]:underline [&_a]:underline-offset-4">{b.body}</div>
          </section>
        ))}
      </div>
    </>
  );
}

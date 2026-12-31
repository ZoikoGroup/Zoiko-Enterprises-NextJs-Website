type Topic = { id: string; title: string; body: string; points: string[]; extra?: React.ReactNode };

/** Anchored topics with a sticky heading column. Used by Operations, Partnerships and Responsibility. */
export default function TopicRows({ topics }: { topics: Topic[] }) {
  return (
    <div className="wrap section grid">
      {topics.map((t) => (
        <section key={t.id} id={t.id} aria-labelledby={`${t.id}-t`} className="grid gap-x-20 gap-y-6 border-t border-line py-12 first:border-0 first:pt-0 last:pb-0 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-16">
          <h2 id={`${t.id}-t`} data-reveal className="text-[clamp(1.6rem,1.2rem+1.4vw,2.25rem)] lg:sticky lg:top-32 lg:self-start">{t.title}</h2>
          <div data-reveal>
            <p className="lede">{t.body}</p>
            <ul className="mt-6 grid gap-3.5">
              {t.points.map((p) => (
                <li key={p} className="flex gap-4"><span aria-hidden="true" className="mt-2 h-3 w-5 shrink-0 bg-saffron [clip-path:polygon(38%_0,100%_0,62%_100%,0_100%)]" /><span>{p}</span></li>
              ))}
            </ul>
            {t.extra && <div className="mt-6">{t.extra}</div>}
          </div>
        </section>
      ))}
    </div>
  );
}

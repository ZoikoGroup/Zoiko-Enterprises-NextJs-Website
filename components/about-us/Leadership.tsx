import ArrowLink from "@/components/ui/ArrowLink";

export default function Leadership() {
  return (
    <section className="section bg-mist" aria-label="Leadership and Group alignment">
      <div className="wrap grid gap-5 lg:grid-cols-2">
        <div id="leadership" data-reveal className="rounded-card bg-white p-7 ring-1 ring-line lg:p-10">
          <h2 className="text-[1.75rem]">Leadership</h2>
          <p className="mt-4 text-slate">Leadership profiles are not published yet. Names, roles and responsibilities will appear here once they are confirmed.</p>
        </div>
        <div id="group-alignment" data-reveal style={{ "--i": 1 } as React.CSSProperties} className="rounded-card bg-white p-7 ring-1 ring-line lg:p-10">
          <h2 className="text-[1.75rem]">Group alignment</h2>
          <p className="mt-4 text-slate">Zoiko Enterprises operates within the Zoiko Group ecosystem and draws on its digital capabilities. The contracting entity is named for each service or agreement.</p>
          <div className="mt-4"><ArrowLink href="/about-us/#governance">See corporate facts</ArrowLink></div>
        </div>
      </div>
    </section>
  );
}

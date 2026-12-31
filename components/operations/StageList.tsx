import { stages } from "@/lib/operations";

/** Six-stage operating model with its evidence gates. Shared by About Us and Operations. */
export default function StageList() {
  return (
    <ol className="grid lg:grid-cols-3 lg:gap-x-5 lg:gap-y-5">
      {stages.map((s, i) => (
        <li key={s.name} data-reveal style={{ "--i": i % 3 } as React.CSSProperties} className="relative flex gap-6 pb-9 last:pb-0 lg:block lg:rounded-card lg:bg-white lg:p-8 lg:ring-1 lg:ring-line">
          {i < stages.length - 1 && <span aria-hidden="true" className="absolute top-8 bottom-0 left-[31px] w-0.5 bg-line lg:hidden" />}
          <span className="z-cut relative grid h-8 w-16 shrink-0 place-items-center bg-saffron-light font-bold text-navy-deep">{i + 1}</span>
          <div className="lg:mt-6">
            <h3 className="text-[1.375rem]">{s.name}</h3>
            <p className="mt-2 text-slate">{s.purpose}</p>
            <p className="mt-4 text-[0.9375rem]"><span className="font-semibold text-emerald">Evidence gate: </span>{s.gate}.</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

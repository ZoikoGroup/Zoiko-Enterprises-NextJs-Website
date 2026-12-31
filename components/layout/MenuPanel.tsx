import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import Picture from "@/components/ui/Picture";
import type { NavItem } from "@/lib/navigation";

type Props = { item: NavItem; open: boolean; swap?: "next" | "prev"; onNavigate: () => void };

const order = (n: number) => ({ "--n": n }) as CSSProperties;

export function PlannedPill({ children }: { children: ReactNode }) {
  return <span className="shrink-0 rounded-full bg-[#dff0e8] px-2 py-1 text-[0.8125rem] xl:px-2.5 leading-none font-semibold text-emerald-deep">{children}</span>;
}

/** One dropdown: picture card plus three columns. Motion lives in globals.css under "Header dropdowns". */
export default function MenuPanel({ item, open, swap, onNavigate }: Props) {
  return (
    <div id={`panel-${item.id}`} inert={!open} data-open={open || undefined} data-swap={swap} className="menu-panel pointer-events-none absolute inset-x-0 top-full pt-3">
      <div className="wrap">
        <div className="pointer-events-auto relative grid min-h-[380px] grid-cols-[244px_repeat(3,minmax(0,1fr))] xl:min-h-[358px] xl:grid-cols-4 rounded-[18px] bg-white p-4 shadow-[0_28px_56px_-20px_rgb(8_49_73/0.45)] before:absolute before:inset-x-0 before:-top-3 before:h-3">
          <div className="menu-card flex flex-col overflow-hidden rounded-xl bg-mist">
            <div className="h-[124px] overflow-hidden">
              <div className="menu-photo h-full">
                {item.card.photo
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={item.card.photo} alt="" width={290} height={112} loading="lazy" decoding="async" className="h-full w-full object-cover" style={{ objectPosition: item.card.focus }} />
                  : item.card.image && <Picture name={item.card.image} alt="" sizes="320px" style={{ objectPosition: item.card.focus }} />}
              </div>
            </div>
            <div className="menu-in flex grow flex-col items-start p-5" style={order(1)}>
              <p className="text-[1.125rem] leading-tight font-bold">{item.card.title}</p>
              <p className="mt-2 mb-4 font-sans text-[0.9375rem] leading-normal text-slate">{item.card.text}</p>
              <Link href={item.href} onClick={onNavigate} className="btn btn-primary mt-auto !min-h-11 !rounded-[10px] !px-5 !py-2 text-[0.9375rem]">View Section Overview<span className="sr-only">: {item.label}</span></Link>
            </div>
          </div>
          {item.groups.map((g, gi) => (
            <div key={g.heading} className="border-line px-4 py-2 not-last:border-r xl:px-7">
              <p className="menu-in mb-2 font-semibold text-emerald" style={order(2 + gi * 2)}>{g.heading}</p>
              <ul>
                {g.links.map((l, li) => (
                  <li key={l.label} className="menu-in flex items-center justify-between gap-2" style={order(3 + gi * 2 + li)}>
                    <Link href={l.href} onClick={onNavigate} className="menu-link grow text-[0.9375rem] xl:text-[1rem]">{l.label}</Link>
                    {l.status && <PlannedPill>{l.status}</PlannedPill>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

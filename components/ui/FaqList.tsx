import { ChevronDown } from "lucide-react";
import type { Faq } from "@/lib/faqs";

/** Native disclosures: every answer is in the HTML, open or closed. */
export default function FaqList({ items, openFirst = false, level = 3, cards = false }: { items: (Faq & { link?: React.ReactNode })[]; openFirst?: boolean; level?: 3 | 4; cards?: boolean }) {
  const H = `h${level}` as "h3" | "h4";
  return (
    <div className={cards ? "grid gap-2.5" : "border-t border-line"}>
      {items.map((f, i) => (
        <details key={f.q} open={openFirst && i === 0} className={cards ? "rounded-[14px] bg-white px-[22px]" : "border-b border-line"}>
          <summary className={`group flex items-center justify-between gap-6 ${cards ? "min-h-[60px] py-3.5" : "min-h-[68px] py-4"}`}>
            <H className={`text-[1.125rem] leading-snug transition-colors duration-200 group-hover:text-emerald ${cards ? "font-menu font-bold" : "font-semibold"}`}>{f.q}</H>
            <ChevronDown size={22} aria-hidden="true" className="disclosure-icon shrink-0 text-emerald" />
          </summary>
          <div className={cards ? "max-w-[78ch] pb-5 text-navy-deep sm:pr-8" : "max-w-[68ch] pr-8 pb-6 text-slate"}><p>{f.a}</p>{f.link}</div>
        </details>
      ))}
    </div>
  );
}

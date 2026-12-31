import { ChevronDown } from "lucide-react";
import type { Faq } from "@/lib/faqs";

/** Native disclosures: every answer is in the HTML, open or closed. */
export default function FaqList({ items, openFirst = false, level = 3 }: { items: (Faq & { link?: React.ReactNode })[]; openFirst?: boolean; level?: 3 | 4 }) {
  const H = `h${level}` as "h3" | "h4";
  return (
    <div className="border-t border-line">
      {items.map((f, i) => (
        <details key={f.q} open={openFirst && i === 0} className="border-b border-line">
          <summary className="group flex min-h-[68px] items-center justify-between gap-6 py-4">
            <H className="text-[1.125rem] leading-snug font-semibold transition-colors duration-200 group-hover:text-emerald">{f.q}</H>
            <ChevronDown size={22} aria-hidden="true" className="disclosure-icon shrink-0 text-emerald" />
          </summary>
          <div className="max-w-[68ch] pr-8 pb-6 text-slate"><p>{f.a}</p>{f.link}</div>
        </details>
      ))}
    </div>
  );
}

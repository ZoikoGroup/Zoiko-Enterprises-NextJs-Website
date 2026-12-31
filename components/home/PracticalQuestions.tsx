import { ChevronRight } from "lucide-react";
import Link from "next/link";
import Photo from "@/components/ui/Photo";

const items = [
  { q: "What does Zoiko Enterprises do?", a: "Zoiko Enterprises is a Zoiko Group business based in Bengaluru. It brings together consumer brands, product development, digital capabilities and commercial partnerships.", cta: "See our businesses", href: "/businesses/" },
  { q: "Which brands are planned?", a: "Eight: Dermisque, Kallyv, ZoikoDerm, Supremo Nutrition, Noxx Caribbean Taste, Noxx Patties, Noxx Chicken and GingerNoxx. Each stays marked as planned until it is ready to launch.", cta: "See the brands", href: "/brands/" },
  { q: "Does it own manufacturing facilities?", a: "We make no claim to own manufacturing facilities. Our model is built around manufacturing partnerships, and facility details will only be published once verified.", cta: "See how we operate", href: "/operations/" },
  { q: "How do retailers and suppliers contact the business?", a: "Choose the partner route that fits you, either Retail & Distribution or Manufacturing & Supply, and send an enquiry from that page.", cta: "Choose a partner route", href: "/partnerships/" },
];

export default function PracticalQuestions() {
  return (
    <section className="section pt-0" aria-labelledby="questions-title">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div data-reveal="mask" className="photo-frame on-dark relative h-[380px] overflow-hidden rounded-card bg-navy-deep sm:h-[480px] lg:h-auto lg:min-h-[640px]">
          <Photo name="restaurant-interior" className="photo-zoom absolute inset-0" />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(8_49_73/0.97)_10%,rgb(8_49_73/0.6)_28%,transparent_52%)]" />
          <h2 id="questions-title" className="absolute inset-x-0 bottom-0 p-7 text-white lg:p-9">Practical questions, answered.</h2>
        </div>
        <ul>
          {items.map((it, i) => (
            <li key={it.q} data-reveal style={{ "--i": i } as React.CSSProperties} className="question border-b border-line py-7 first:pt-0 last:border-0 last:pb-0">
              <h3 className="text-[1.3125rem]">{it.q}</h3>
              <p className="mt-2 max-w-[68ch] text-slate">{it.a}</p>
              <Link href={it.href} className="text-link mt-1.5 font-menu">{it.cta}<ChevronRight size={18} strokeWidth={2.5} aria-hidden="true" /></Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import { ArrowRight } from "lucide-react";
import Link from "next/link";

const cards = [
  ["Manufacturing & Supply", "Describe your capability", "/partnerships/?purpose=manufacturing#enquiry"],
  ["Retail & Distribution", "Discuss channels and territory", "/partnerships/?purpose=retail#enquiry"],
  ["Technology Alliances", "Build or integrate together", "/partnerships/?purpose=technology#enquiry"],
  ["Careers", "See actual openings", "/careers/"],
];

export default function WorkWithUs() {
  return (
    <section className="section" aria-labelledby="work-title">
      <div className="wrap">
        <h2 id="work-title" data-reveal>How to work with us</h2>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(([t, d, href], i) => (
            <li key={t} data-reveal style={{ "--i": i } as React.CSSProperties}>
              <Link href={href} className="z-fill group flex h-full min-h-[210px] flex-col justify-between rounded-card p-6 ring-1 ring-line transition-colors duration-700 ease-smooth hover:text-white focus-visible:text-white">
                <ArrowRight size={26} aria-hidden="true" className="text-emerald transition-[translate,color] duration-700 ease-smooth group-hover:translate-x-2 group-hover:text-saffron-light" />
                <span><span className="block text-[1.375rem] leading-tight font-semibold tracking-[-0.02em]">{t}</span><span className="mt-2 block text-slate transition-colors duration-700 ease-smooth group-hover:text-[#dbe8ee] group-focus-visible:text-[#dbe8ee]">{d}</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

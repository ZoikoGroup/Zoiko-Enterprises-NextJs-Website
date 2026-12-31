import { ArrowRight } from "lucide-react";
import Link from "next/link";

type L = { label: string; href: string };
/** Compact closing block for inner pages. */
export default function NextStep({ title, primary, secondary }: { title: string; primary: L; secondary?: L }) {
  return (
    <section className="border-t border-line bg-white">
      <div data-reveal className="wrap flex flex-col justify-between gap-8 py-16 lg:flex-row lg:items-center lg:py-20">
        <h2 className="max-w-[22ch]">{title}</h2>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={primary.href} className="btn btn-primary">{primary.label}<ArrowRight size={18} aria-hidden="true" /></Link>
          {secondary && <Link href={secondary.href} className="btn btn-outline">{secondary.label}</Link>}
        </div>
      </div>
    </section>
  );
}

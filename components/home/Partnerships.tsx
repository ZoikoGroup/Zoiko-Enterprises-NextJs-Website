import { ChevronRight } from "lucide-react";
import Link from "next/link";
import Photo from "@/components/ui/Photo";
import { partnerHref } from "@/lib/navigation";

const routes = [
  { photo: "factory-workers-production-line", title: "Manufacturing & Supply", body: "Tell us what you make, your capacity and how your products are qualified.", cta: "Propose a capability", purpose: "manufacturing" },
  { photo: "supermarket-fresh-vegetables", title: "Retail & Distribution", body: "Explore which planned brands and channels could suit your market.", cta: "Explore market channels", purpose: "retail" },
  { photo: "team-meeting-whiteboard", title: "Technology & Strategic Alliances", body: "Build, integrate or collaborate with us on products and systems.", cta: "Start a collaboration", purpose: "technology" },
];

export default function Partnerships() {
  return (
    <section className="section on-dark bg-navy text-white" aria-labelledby="partners-title">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div data-reveal>
            <p className="eyebrow">Partner pathways</p>
            <h2 id="partners-title">Build with Zoiko Enterprises.</h2>
            <p className="lede mt-4">Choose the route that matches what you bring. Each one leads to its own enquiry.</p>
          </div>
          <div data-reveal className="shrink-0"><Link href={partnerHref} className="btn btn-saffron">Discuss a Partnership<ChevronRight size={18} strokeWidth={2.5} aria-hidden="true" /></Link></div>
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {routes.map((r, i) => (
            <li key={r.title} data-reveal="mask" style={{ "--i": i } as React.CSSProperties}>
              <Link href={`/partnerships/?purpose=${r.purpose}#enquiry`} className="photo-card flex h-full flex-col rounded-card bg-[#062b41]">
                <span className="block aspect-[418/270] overflow-hidden"><Photo name={r.photo} className="photo-zoom" /></span>
                <span className="flex grow flex-col items-start p-6">
                  <span className="max-w-[17ch] font-menu text-[1.375rem] leading-tight font-bold lg:max-w-[20ch]">{r.title}</span>
                  <span className="mt-3 mb-5 block text-[1rem] leading-relaxed text-[#d5e3ea]">{r.body}</span>
                  <span className="photo-cta mt-auto inline-flex items-center gap-2 font-menu font-semibold text-saffron-light">{r.cta}<ChevronRight size={18} strokeWidth={2.5} aria-hidden="true" /></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

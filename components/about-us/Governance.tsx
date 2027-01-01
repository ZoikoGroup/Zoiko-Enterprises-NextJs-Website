import { ChevronRight } from "lucide-react";
import Link from "next/link";
import Photo from "@/components/ui/Photo";

const points = [
  { title: "Clear responsibility", body: "Every product and partnership is planned to have a named owner and a route for raising problems." },
  { title: "Quality before promotion", body: "Certificates and product claims appear only once they are verified for the right product and company." },
  { id: "group-alignment", title: "Our place in Zoiko Group", body: "We work within the Zoiko Group ecosystem. Group offices and companies are separate from Zoiko Enterprises, and we will not present them as our own branches." },
  { title: "Your information", body: "We explain how enquiries are handled and collect only what is needed." },
];
const links = [
  { label: "Quality and product safety", href: "/responsibility/#quality" },
  { label: "Privacy and data protection", href: "/privacy/" },
];

export default function Governance() {
  return (
    <section id="governance" className="section bg-mist" aria-labelledby="gov-title">
      <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-[72px]">
        <div data-reveal="mask" className="photo-frame relative aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-auto lg:min-h-[680px]">
          <Photo folder="about-us" name="developer-at-sticky-note-wall" alt="Smiling developer at a computer in front of a wall of sticky notes" className="photo-zoom absolute inset-0 object-[0%_50%]" />
        </div>
        <div className="self-center">
          <div data-reveal>
            <h2 id="gov-title">Governance you can check</h2>
            <p className="lede mt-4">We aim to apply clear responsibilities, product-specific quality checks and transparent communications.</p>
          </div>
          <div className="mt-7">
            {points.map((p) => (
              <div key={p.title} id={p.id} data-reveal className="border-t border-line py-4">
                <h3 className="text-[1.3125rem]">{p.title}</h3>
                <p className="mt-1 text-navy-deep">{p.body}</p>
              </div>
            ))}
          </div>
          <div data-reveal className="mt-4 flex flex-wrap gap-x-8">
            {links.map((l) => <Link key={l.href} href={l.href} className="text-link font-menu">{l.label}<ChevronRight size={18} strokeWidth={2.5} aria-hidden="true" /></Link>)}
          </div>
        </div>
      </div>
    </section>
  );
}

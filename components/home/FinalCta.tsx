import { ChevronRight } from "lucide-react";
import Link from "next/link";
import Photo from "@/components/ui/Photo";
import { partnerHref } from "@/lib/navigation";

const halves = [
  { photo: "design-team-planning-board", label: "Explore Our Brands", href: "/brands/" },
  { photo: "container-port", label: "Partner With Us", href: partnerHref },
];

export default function FinalCta() {
  return (
    <section className="on-dark bg-navy text-white" aria-labelledby="cta-title">
      <h2 id="cta-title" data-reveal className="wrap py-16 text-center lg:py-20 lg:text-[3.25rem]">Explore the brands. <br />Build the opportunities.</h2>
      <div className="grid md:grid-cols-2">
        {halves.map((h, i) => (
          <div key={h.label} data-reveal="mask" style={{ "--i": i * 2 } as React.CSSProperties} className="photo-frame relative flex h-[300px] items-end justify-center overflow-hidden bg-navy-deep pb-10 sm:h-[360px] lg:h-[clamp(380px,28vw,520px)] lg:pb-12">
            <Photo name={h.photo} className="photo-zoom absolute inset-0" />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(11_65_95/0.88),rgb(11_65_95/0.25)_65%)]" />
            <Link href={h.href} className="btn btn-saffron relative">{h.label}<ChevronRight size={18} strokeWidth={2.5} aria-hidden="true" /></Link>
          </div>
        ))}
      </div>
    </section>
  );
}

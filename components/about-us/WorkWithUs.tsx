import { ChevronRight } from "lucide-react";
import Link from "next/link";
import Photo from "@/components/ui/Photo";

const cards = [
  { photo: "warehouse-workers-between-shelves", title: "Manufacturing & Supply", body: "Describe your capabilities, qualifications and coverage.", cta: "Propose a capability", href: "/partnerships/?purpose=manufacturing#enquiry" },
  { photo: "independent-shop-interior", title: "Retail & Distribution", body: "Explore territories, channels and planned products.", cta: "Explore market channels", href: "/partnerships/?purpose=retail#enquiry" },
  { photo: "women-working-on-laptops", title: "Technology Alliances", body: "Build, integrate or collaborate with us.", cta: "Start a collaboration", href: "/partnerships/?purpose=technology#enquiry" },
  { photo: "smiling-professional-with-notebook", title: "Careers", body: "See actual openings and who the employer is.", cta: "View careers", href: "/careers/" },
];

export default function WorkWithUs() {
  return (
    <section className="section pt-0" aria-labelledby="work-title">
      <div className="wrap">
        <h2 id="work-title" data-reveal>How to work with us</h2>
        <ul className="mt-11 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((c, i) => (
            <li key={c.title} data-reveal="mask" style={{ "--i": i } as React.CSSProperties}>
              <Link href={c.href} className="photo-card on-dark relative flex h-[400px] items-end rounded-[20px] bg-navy-deep text-white">
                <Photo folder="about-us" name={c.photo} className="photo-zoom absolute inset-0 -z-10 object-[50%_25%]" />
                <span className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(6_43_65)_12%,rgb(8_49_73/0.85)_34%,transparent_62%)]" />
                <span className="photo-text block p-6">
                  <span className="block font-menu text-[1.4375rem] leading-tight font-bold">{c.title}</span>
                  <span className="mt-1.5 block text-[1rem] leading-normal">{c.body}</span>
                  <span className="photo-cta mt-3 inline-flex items-center gap-2 font-menu font-semibold text-saffron-light">{c.cta}<ChevronRight size={18} strokeWidth={2.5} aria-hidden="true" /></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

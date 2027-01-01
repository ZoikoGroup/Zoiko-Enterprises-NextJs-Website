import { ChevronRight } from "lucide-react";
import Link from "next/link";
import Photo from "@/components/ui/Photo";

const photos = [
  { name: "two-people-talking-outdoors", alt: "Two people talking and smiling outdoors", area: "row-span-2" },
  { name: "man-with-coffee-at-monitors", alt: "Man with a mug smiling beside his monitors", area: "" },
  { name: "man-typing-on-laptop", alt: "Man typing on a laptop in a shared office", area: "" },
];

export default function IndiaAsia() {
  return (
    <section id="india-asia" className="section" aria-labelledby="asia-title">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,520fr)_minmax(0,728fr)] lg:gap-[72px]">
        <div data-reveal>
          <h2 id="asia-title" className="lg:text-[clamp(1.75rem,2.9vw,2.7rem)]">Based in Bengaluru, attentive to every market</h2>
          <p className="lede mt-5 !text-navy-deep">We are attentive to India’s diverse markets and to wider Asian opportunities. For us, that means researching specific places and languages, not relying on one general picture of a region.</p>
          <p className="lede mt-4 !text-navy-deep">We begin in English (India). Other languages will follow only with people who know them well enough to own the content.</p>
          <Link href="/careers/" className="text-link mt-5 font-menu">Careers at Zoiko Enterprises<ChevronRight size={18} strokeWidth={2.5} aria-hidden="true" /></Link>
        </div>
        <div className="grid aspect-[728/494] grid-cols-[3fr_2fr] grid-rows-[26fr_22fr] gap-2.5 sm:gap-3.5">
          {photos.map((p, i) => (
            <div key={p.name} data-reveal="mask" style={{ "--i": i * 1.5 } as React.CSSProperties} className={`photo-frame relative overflow-hidden rounded-[20px] ${p.area}`}>
              <Photo folder="about-us" name={p.name} alt={p.alt} className="photo-zoom absolute inset-0" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

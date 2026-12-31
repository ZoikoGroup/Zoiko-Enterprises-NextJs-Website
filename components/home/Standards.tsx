import { ChevronRight } from "lucide-react";
import Link from "next/link";
import Photo from "@/components/ui/Photo";

const links = [
  { title: "Quality & Product Safety", body: "Product claims are reviewed for each brand before anything is published.", href: "/responsibility/#quality", photo: "laboratory-quality-inspection" },
  { title: "Partner Standards", body: "Clear expectations for sourcing, qualification and conduct.", href: "/responsibility/#sourcing", photo: "business-team-joining-hands" },
  { title: "People & Culture", body: "Respectful, inclusive work across teams and partners.", href: "/responsibility/#people", photo: "team-social-gathering" },
  { title: "Privacy & Ethics", body: "We collect only what we need and explain why.", href: "/responsibility/#ethics", photo: "laptop-on-white-desk" },
];

export default function Standards() {
  return (
    <section className="section" aria-labelledby="standards-title">
      <div className="wrap">
        <h2 id="standards-title" data-reveal>Standards matter at every stage.</h2>
        <p data-reveal className="lede mt-4">Certifications and approvals will appear here only when they are held by the relevant company or product.</p>
        <ul className="mt-10 grid gap-5 lg:grid-cols-2">
          {links.map((l, i) => (
            <li key={l.href} data-reveal style={{ "--i": i % 2 } as React.CSSProperties}>
              <Link href={l.href} className="photo-card grid h-full min-h-[180px] grid-cols-[34%_1fr] rounded-card bg-mist sm:min-h-[240px] sm:grid-cols-[200px_1fr]">
                <span className="relative block overflow-hidden"><Photo name={l.photo} className="photo-zoom absolute inset-0" /></span>
                <span className="z-panel flex items-center justify-between gap-4 p-5 sm:p-6">
                  <span>
                    <span className="block font-menu text-[1.1875rem] leading-tight font-bold sm:text-[1.3125rem]">{l.title}</span>
                    <span className="mt-2 block text-[0.9375rem] leading-normal text-slate">{l.body}</span>
                  </span>
                  <span className="go shrink-0 bg-white max-[479px]:!hidden"><ChevronRight size={18} strokeWidth={2.5} aria-hidden="true" /></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

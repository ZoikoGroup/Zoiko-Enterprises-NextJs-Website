import type { Metadata } from "next";
import Link from "next/link";
import { legalLinks, mainNav } from "@/lib/navigation";
import { canonical } from "@/lib/site";

export const metadata: Metadata = { title: "Sitemap", description: "Every page on the Zoiko Enterprises website.", ...canonical("/site-map/") };
const link = "inline-flex min-h-9 items-center text-slate underline decoration-line underline-offset-4 hover:text-navy hover:decoration-navy";

export default function SiteMapPage() {
  return (
    <>
      <div className="bg-mist"><div className="wrap py-14 lg:py-20"><h1>Sitemap</h1></div></div>
      <div className="wrap section grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {mainNav.map((n) => (
          <section key={n.id}>
            <h2 className="text-[1.25rem]"><Link href={n.href} className="hover:text-emerald">{n.label}</Link></h2>
            <ul className="mt-2">{n.groups.flatMap((g) => g.links).filter((l, i, all) => l.href.startsWith(`${n.href}#`) && all.findIndex((x) => x.href === l.href) === i).map((l) => <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>)}</ul>
          </section>
        ))}
        <section>
          <h2 className="text-[1.25rem]">Contact and legal</h2>
          <ul className="mt-2">{[{ label: "Home", href: "/" }, { label: "Careers", href: "/careers/" }, { label: "Contact", href: "/contact/" }, ...legalLinks.slice(0, -1)].map((l) => <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>)}</ul>
        </section>
      </div>
    </>
  );
}

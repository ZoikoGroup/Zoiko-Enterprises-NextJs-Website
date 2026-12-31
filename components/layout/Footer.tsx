import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { BaseWave, CornerSwoosh, Flag, SocialIcon, Tower } from "@/components/layout/FooterArt";
import { footerColumns, legalLinks, partnerHref } from "@/lib/navigation";
import { corporateFacts as facts, groupOffices, socialLinks } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="on-dark bg-[#062b41] text-white">
      <section aria-labelledby="footer-cta" className="relative isolate overflow-clip bg-navy">
        <CornerSwoosh />
        {/* Animated map: the light spreads from Bengaluru. Its own CSS lives inside the SVG. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/india-map.svg" alt="" width={740} height={260} loading="lazy" className="absolute right-0 bottom-0 -z-10 h-[230px] w-auto max-w-none sm:h-full sm:max-lg:right-[-40px]" />
        <div className="wrap flex flex-col gap-6 pt-28 pb-[230px] sm:pt-32 sm:pb-12 lg:min-h-[260px] lg:flex-row lg:items-center lg:gap-8 lg:py-10 lg:pl-[90px] min-[1400px]:gap-10 min-[1400px]:pl-[120px]">
          <h2 id="footer-cta" className="font-menu text-[clamp(1.9rem,1.4rem+1.3vw,2.375rem)] font-bold tracking-[-0.02em] whitespace-nowrap">Let’s Build Together</h2>
          <div className="flex flex-col gap-6 lg:border-l lg:border-white/30 lg:py-2 lg:pl-8 min-[1400px]:flex-row min-[1400px]:items-center min-[1400px]:gap-10 min-[1400px]:pl-9">
            <p className="max-w-[37ch] text-[1.0625rem] leading-relaxed text-[#dbe8ee] sm:max-[1399px]:max-w-[31ch]">Partner with Zoiko Enterprises to develop brands, expand markets and create lasting value in India and globally.</p>
            <Link href={partnerHref} className="btn w-fit shrink-0 bg-saffron-light text-navy-deep [--wipe:#fff]">Partner With Us<ChevronRight size={18} strokeWidth={2.5} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <div className="wrap grid gap-x-10 gap-y-12 pt-14 pb-14 lg:grid-cols-[230px_1fr]">
        <div className="lg:border-r lg:border-white/15 lg:pr-8">
          <Link href="/" aria-label="Zoiko Enterprises home" className="footer-logo inline-block rounded-xl bg-white px-4 py-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/zoiko-enterprises-logo.webp" alt="Zoiko Enterprises" width={1006} height={354} loading="lazy" className="h-auto w-[166px]" />
          </Link>
          <p className="mt-6 max-w-[34ch] text-[0.9375rem] leading-relaxed text-[#d5e3ea]">An India-based Zoiko Group business connecting brands, product development and global market opportunity.</p>
          <ul className="mt-6 flex gap-2">
            {/* An icon becomes a link as soon as its address is added in lib/site.ts. */}
            {socialLinks.map((s) => (
              <li key={s.name} className="footer-social" aria-hidden={!s.url || undefined}>
                {s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${s.name} (opens in a new tab)`} className="block"><SocialIcon name={s.name} /></a> : <SocialIcon name={s.name} />}
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 xl:grid-cols-4 xl:gap-x-10">
          {footerColumns.map((c, i) => (
            <div key={c.heading} data-reveal style={{ "--i": i % 4 } as CSSProperties} className="footer-col">
              <h2 className="font-menu text-[1.0625rem] font-bold tracking-normal">{c.heading}</h2>
              <ul className="mt-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="footer-link"><span>{l.label}</span><ChevronRight size={15} aria-hidden="true" /></Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <section aria-labelledby="footer-offices" className="border-y border-white/10 bg-navy">
        <div className="wrap py-12">
          <h2 id="footer-offices" className="font-menu text-[1.5rem] font-bold tracking-[-0.01em]">Zoiko Group headquarters</h2>
          <p className="mt-1 text-[0.9375rem] text-[#c9dde6]">Group offices, separate from the India company’s own office below.</p>
          <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-[1fr_1.1fr_1.36fr_1.15fr]">
            {groupOffices.map((o, i) => (
              <li key={o.title} data-reveal style={{ "--i": i } as CSSProperties} className="footer-office flex gap-4 border-white/20 xl:not-last:border-r xl:not-last:pr-2">
                <Tower />
                <div>
                  <h3 className="font-menu text-[1.0625rem] font-bold">{o.title}</h3>
                  <p className="mt-2 flex items-center gap-2.5 text-[0.9375rem]"><Flag code={o.flag} />{o.country}</p>
                  <address className="mt-2 text-[0.9375rem] leading-relaxed text-[#d5e3ea] not-italic">{o.lines.map((line) => <span key={line} className="block">{line}</span>)}</address>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="wrap pt-7 pb-6 text-[0.9375rem]">
        <div className="flex flex-col gap-x-7 gap-y-1 border-b border-[#4fc08d]/40 pb-7 lg:flex-row">
          <h2 className="shrink-0 font-menu text-[1rem] leading-[1.6] font-bold tracking-normal text-[#7fe0b0]">Zoiko Enterprises India office</h2>
          <address className="text-[#d5e3ea] not-italic">{facts.registeredOffice || facts.indiaOffice}</address>
        </div>
        <div className="flex flex-col gap-x-8 gap-y-3 pt-5 text-[0.875rem] xl:flex-row xl:items-center xl:justify-between">
          <p className="xl:shrink-0">© {new Date().getFullYear()} {facts.legalName || facts.name}. A Zoiko Group company. All rights reserved.{facts.cin && ` CIN ${facts.cin}.`}{facts.gstin && ` GSTIN ${facts.gstin}.`}</p>
          <nav aria-label="Legal"><ul className="-ml-3 flex flex-wrap">
            {[{ label: "Contact", href: "/contact/" }, ...legalLinks.filter((l) => l.href !== "/disclaimer/")].map((l) => (
              <li key={l.href} className="flex items-center not-last:after:h-3.5 not-last:after:w-px not-last:after:bg-white/30"><Link href={l.href} className="inline-flex min-h-9 items-center px-3 transition-colors hover:text-saffron-light">{l.label}</Link></li>
            ))}
          </ul></nav>
        </div>
      </div>
      <BaseWave />
    </footer>
  );
}

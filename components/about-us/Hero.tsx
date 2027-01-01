import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import Photo from "@/components/ui/Photo";

const HEADLINE = ["Purpose-built in", "India. Connected", "to the world."];
const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export default function Hero() {
  return (
    <section id="our-company" className="relative overflow-clip bg-mist">
      <div className="wrap grid items-center gap-12 pt-12 pb-32 sm:pb-40 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.13fr)] lg:gap-20 lg:pt-6 lg:pb-[clamp(120px,13.5vw,220px)]">
        <div>
          <h1 aria-label="Purpose-built in India. Connected to the world.">
            {HEADLINE.map((l, i) => <span key={l} aria-hidden="true" className="rise" style={delay(i * 0.12)}><span>{l}</span></span>)}
          </h1>
          <p className="lede fade-up mt-6 !text-navy-deep" style={delay(0.4)}>Zoiko Enterprises is an India-based platform for consumer brands and connected commercial capabilities within the Zoiko Group ecosystem.</p>
          <div className="fade-up mt-7" style={delay(0.52)}>
            <Link href="/businesses/" className="btn btn-primary">Explore Our Businesses<ChevronRight size={18} strokeWidth={2.5} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="fade-up relative mb-[12%] ml-[4%]" style={delay(0.3)}>
          <div className="aspect-[676/500] overflow-hidden rounded-3xl">
            <div className="settle h-full"><Photo folder="about-us" name="businesswoman-viewing-global-network" priority alt="Woman looking out over a city at night beneath a glowing map of connected people" /></div>
          </div>
          {/* The pale border is part of this picture. */}
          <Photo folder="about-us" name="colleagues-smiling-at-laptop" priority className="absolute -bottom-[21%] -left-[5.3%] !h-auto !w-[59%]" alt="Four colleagues smiling together around a laptop" />
        </div>
      </div>
      <HeroWave />
    </section>
  );
}

function HeroWave() {
  return (
    <svg viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 -bottom-px h-[60px] w-full sm:h-[84px] lg:h-[7.6vw]">
      <path className="curve-load" style={delay(0.3)} fill="#f2a83c" d="M0 7C280-12 520 67 860 67 1080 67 1260 45 1440 18V110H0z" />
      <path className="curve-load" style={delay(0.65)} fill="#0d7e56" d="M0 42C300 12 560 79 880 79 1100 79 1280 58 1440 33V110H0z" />
      <path fill="#fff" d="M0 83C320 48 560 92 900 92 1120 92 1300 80 1440 63V111H0z" />
    </svg>
  );
}

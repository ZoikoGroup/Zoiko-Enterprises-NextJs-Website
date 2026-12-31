import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import Photo from "@/components/ui/Photo";
import { partnerHref } from "@/lib/navigation";

const HEADLINE = ["Building Brands", "and Businesses for", "India and Beyond."];
const AREAS = ["Brand Development", "Technology", "Partnerships", "Market Access"];
const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export default function Hero() {
  return (
    <section className="on-dark relative isolate overflow-clip bg-navy text-white lg:flex lg:h-[clamp(550px,48.6vw,900px)] lg:items-center">
      <div className="wrap pt-12 pb-10 sm:pt-16 lg:pt-0 lg:pb-[7.5vw]">
        <div className="lg:w-[42%] lg:min-w-[430px]">
          <p className="fade-up mb-3 font-medium text-[#7fe0b0]">India at the heart of global enterprise</p>
          <h1 className="text-[clamp(2.1rem,1.2rem+4vw,3.4rem)] leading-[1.1] lg:text-[clamp(2.6rem,3.7vw,3.5rem)]" aria-label="Building Brands and Businesses for India and Beyond.">
            {HEADLINE.map((l, i) => <span key={l} aria-hidden="true" className="rise" style={delay(i * 0.12)}><span>{l}</span></span>)}
          </h1>
          <p className="fade-up mt-5 max-w-[46ch] text-[1.0625rem] leading-relaxed text-[#dbe8ee] lg:max-w-[38ch] xl:max-w-[46ch]" style={delay(0.4)}>
            Zoiko Enterprises connects distinctive consumer brands, product development, digital capabilities and commercial partnerships from Bengaluru.
          </p>
          <div className="fade-up mt-7 flex flex-col gap-3 sm:flex-row" style={delay(0.52)}>
            <Link href="/brands/" className="btn btn-saffron whitespace-nowrap lg:max-xl:!px-4">Explore Our Brands<ChevronRight size={18} strokeWidth={2.5} aria-hidden="true" /></Link>
            <Link href={partnerHref} className="btn whitespace-nowrap lg:max-xl:!px-4 border-[1.5px] border-white text-white [--wipe:#fff] hover:text-navy-deep">Partner With Us<ChevronRight size={18} strokeWidth={2.5} aria-hidden="true" /></Link>
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-3.5 gap-y-1 font-menu text-[0.9375rem] font-semibold">
            {AREAS.map((a, i) => <li key={a} className="fade-up flex items-center gap-3.5 not-last:after:size-1.5 not-last:after:rounded-full not-last:after:bg-saffron-light" style={delay(0.64 + i * 0.09)}>{a}</li>)}
          </ul>
        </div>
      </div>

      <div className="hero-photo [mask-image:linear-gradient(to_bottom,transparent_1%,black_22%)] lg:[mask-image:linear-gradient(to_right,transparent_0.5%,black_5%)] relative aspect-[5/4] overflow-clip sm:aspect-[16/10] lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:aspect-auto lg:w-[62%] xl:w-[60%]">
        <div className="settle h-full"><Photo name="team-reviewing-products" priority className="hero-drift origin-[0%_60%] object-[0%_50%]" alt="Six colleagues around a table smiling as they compare unbranded product samples beside a laptop" /></div>
      </div>
      <HeroWave />
    </section>
  );
}

function HeroWave() {
  const saffron = "M0 10C60 0 130 2 200 14 320 36 420 66 560 69 680 71 780 64 853 57V80H0z";
  const green = "M0 45C60 30 130 22 200 28 330 38 430 68 600 73 700 74 790 69 853 64V80H0z";
  return (
    <svg viewBox="0 0 853 80" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 -bottom-px h-[56px] w-full sm:h-[84px] lg:h-[9.4vw]">
      <clipPath id="hero-wave"><path d={saffron} /></clipPath>
      <linearGradient id="hero-light"><stop stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".5" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      <path className="curve-load" style={delay(0.3)} fill="#f2a83c" d={saffron} />
      <path className="curve-load" style={delay(0.65)} fill="#0d7e56" d={green} />
      <g clipPath="url(#hero-wave)"><svg width="853" height="80" overflow="visible"><g className="curve-light" style={{ transformBox: "view-box" }}><rect width="240" height="80" fill="url(#hero-light)" /></g></svg></g>
      <path fill="#fff" d="M0 71C70 56 160 52 260 56 380 60 480 73 620 75 720 76 800 73 853 70V81H0z" />
    </svg>
  );
}

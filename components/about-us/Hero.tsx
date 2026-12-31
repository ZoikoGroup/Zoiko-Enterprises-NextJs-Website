import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import Picture from "@/components/ui/Picture";

export default function Hero() {
  return (
    <section id="our-company" className="bg-mist">
      <div className="wrap pt-6">
        <nav aria-label="Breadcrumb"><ol className="flex gap-2 text-[0.9375rem] text-slate">
          <li><Link href="/" className="underline underline-offset-4 hover:text-navy">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">About Us</li>
        </ol></nav>
      </div>
      <div className="wrap grid items-end gap-8 pt-10 pb-12 lg:grid-cols-[7fr_5fr] lg:gap-16 lg:pt-14 lg:pb-16">
        <h1>
          <span className="rise"><span>Purpose-built in India.</span></span>{" "}
          <span className="rise" style={{ "--d": "0.1s" } as CSSProperties}><span>Connected to the world.</span></span>
        </h1>
        <div className="fade-up" style={{ "--d": "0.25s" } as CSSProperties}>
          <p className="lede">Zoiko Enterprises is an India-based platform for consumer brands and connected commercial capabilities within the Zoiko Group ecosystem.</p>
          <Link href="/businesses/" className="btn btn-primary mt-6">Explore Our Businesses<ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </div>
      <div className="fade-up aspect-[4/3] overflow-clip sm:aspect-[16/9] lg:aspect-[21/9] lg:max-h-[640px] lg:w-full" style={{ "--d": "0.3s" } as CSSProperties}>
        <div className="settle h-full">
          <Picture name="about" priority sizes="100vw" className="object-[50%_62%]" alt="Illustration of a workbench of unbranded product samples in front of three arches, lit through a jaali screen" />
        </div>
      </div>
    </section>
  );
}

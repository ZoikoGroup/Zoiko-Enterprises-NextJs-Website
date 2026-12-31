import type { Metadata, Viewport } from "next";
import { Figtree, Inter } from "next/font/google";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import MotionObserver from "@/components/layout/MotionObserver";
import PageCurtain from "@/components/layout/PageCurtain";
import SiteLoader from "@/components/layout/SiteLoader";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], axes: ["opsz"], variable: "--font-inter", display: "swap" });

/** Header and menus only. */
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl || "http://localhost:3000"),
  title: { default: "Zoiko Enterprises | Brands, Technology & Partnerships in India", template: "%s | Zoiko Enterprises" },
  description:
    "Explore Zoiko Enterprises, a Bengaluru-based Zoiko Group business platform for consumer brands, digital capabilities and commercial partnerships in India.",
  openGraph: { type: "website", locale: "en_IN", siteName: "Zoiko Enterprises" },
};

export const viewport: Viewport = { themeColor: "#0b415f" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${figtree.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        {/* The logo intro plays once per visit; this runs before first paint so it never flashes. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("ze-visited"))document.documentElement.dataset.visited="";sessionStorage.setItem("ze-visited","1")}catch(e){}`,
          }}
        />
        <a href="#main" className="fixed top-3 left-3 z-[110] -translate-y-24 rounded-xl bg-saffron-light px-5 py-3 font-semibold text-navy-deep focus:translate-y-0">
          Skip to content
        </a>
        <SiteLoader />
        <PageCurtain />
        <MotionObserver />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import BrandDirectory from "@/components/brands/BrandDirectory";
import NextStep from "@/components/ui/NextStep";
import PageHero from "@/components/ui/PageHero";
import Picture from "@/components/ui/Picture";
import { canonical } from "@/lib/site";

export const metadata: Metadata = { title: "Brands", description: "The planned Zoiko Enterprises portfolio: Dermisque, Kallyv, ZoikoDerm, Supremo Nutrition, Noxx Caribbean Taste, Noxx Patties, Noxx Chicken and GingerNoxx.", ...canonical("/brands/") };

export default function BrandsPage() {
  return (
    <>
      <PageHero title="Eight brands. Eight different jobs." intro="Every brand in the portfolio is planned. When one is ready to launch, its status will change here and we will point you to official sales channels." visual={<Picture name="ginger" priority sizes="(min-width: 1024px) 50vw, 100vw" alt="Concept illustration of a ginger drink bottle, an iced glass and ginger root" />} />
      <BrandDirectory />
      <section className="section bg-mist" aria-labelledby="distinct-title">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-20">
          <h2 id="distinct-title" data-reveal>Easy to tell apart</h2>
          <dl className="border-t border-line">
            {[["Dermisque and ZoikoDerm", "Dermisque is positioned around premium skincare. ZoikoDerm focuses on functional cleansing, hygiene and everyday care, including bar and liquid soaps and lotions."],
              ["Kallyv", "Sun protection and photoprotection skincare, kept separate from daily skincare and cleansing."],
              ["The Noxx family", "Noxx Caribbean Taste is about food experiences, Noxx Patties is primarily ready to eat, and Noxx Chicken is quick-service dining. GingerNoxx is the ginger-led beverage concept."]].map(([t, d]) => (
              <div key={t} data-reveal className="grid gap-x-8 gap-y-2 border-b border-line py-6 sm:grid-cols-[230px_1fr]"><dt className="text-[1.1875rem] font-semibold">{t}</dt><dd className="text-slate">{d}</dd></div>
            ))}
          </dl>
        </div>
      </section>
      <NextStep title="Interested in stocking or making one of these?" primary={{ label: "Retail & Distribution", href: "/partnerships/?purpose=retail#enquiry" }} secondary={{ label: "Manufacturing & Supply", href: "/partnerships/?purpose=manufacturing#enquiry" }} />
    </>
  );
}

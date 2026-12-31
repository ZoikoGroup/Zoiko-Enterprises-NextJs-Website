import type { Metadata } from "next";
import CompanyFaq from "@/components/about-us/CompanyFaq";
import Differentiators from "@/components/about-us/Differentiators";
import Foundations from "@/components/about-us/Foundations";
import Governance from "@/components/about-us/Governance";
import Hero from "@/components/about-us/Hero";
import IndiaAsia from "@/components/about-us/IndiaAsia";
import OperatingModel from "@/components/about-us/OperatingModel";
import Problems from "@/components/about-us/Problems";
import Values from "@/components/about-us/Values";
import WhatWeDo from "@/components/about-us/WhatWeDo";
import WhoWeAre from "@/components/about-us/WhoWeAre";
import WorkWithUs from "@/components/about-us/WorkWithUs";
import Leadership from "@/components/about-us/Leadership";
import NextStep from "@/components/ui/NextStep";
import { canonical, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "About Zoiko Enterprises | Purpose, Mission & India Operations" },
  description: "Learn about Zoiko Enterprises: an India-based Zoiko Group business platform, its purpose, mission, planned brands, operating model and partnerships.",
  ...canonical("/about-us/"),
};

const breadcrumbs = {
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
    { "@type": "ListItem", position: 2, name: "About Us", item: `${siteUrl}/about-us/` },
  ],
};

export default function AboutUsPage() {
  return (
    <>
      {siteUrl && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />}
      <Hero />
      <WhoWeAre />
      <Foundations />
      <Problems />
      <Differentiators />
      <Values />
      <OperatingModel />
      <WhatWeDo />
      <Governance />
      <Leadership />
      <IndiaAsia />
      <WorkWithUs />
      <CompanyFaq />
      <NextStep title="Build with us." primary={{ label: "Discover Our Businesses", href: "/businesses/" }} secondary={{ label: "Contact Zoiko Enterprises", href: "/contact/" }} />
    </>
  );
}

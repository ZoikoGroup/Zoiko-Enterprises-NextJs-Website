import type { Metadata } from "next";
import SectorList from "@/components/businesses/SectorList";
import NextStep from "@/components/ui/NextStep";
import PageHero from "@/components/ui/PageHero";
import Picture from "@/components/ui/Picture";
import { canonical } from "@/lib/site";

export const metadata: Metadata = { title: "Businesses", description: "Five Zoiko Enterprises sectors: beauty and personal care, nutrition and wellness, food and hospitality, technology and digital, trade and distribution.", ...canonical("/businesses/") };

export default function BusinessesPage() {
  return (
    <>
      <PageHero title="Five sectors, one operating discipline." intro="Each sector has its own customers, rules and pace. What they share is a single method for developing, checking and bringing ideas to market." visual={<Picture name="trade" priority sizes="(min-width: 1024px) 50vw, 100vw" alt="Illustration of shipping containers and taped cartons" />} />
      <SectorList />
      <NextStep title="See a sector that fits your business?" primary={{ label: "Partner With Us", href: "/partnerships/" }} secondary={{ label: "Explore brands", href: "/brands/" }} />
    </>
  );
}

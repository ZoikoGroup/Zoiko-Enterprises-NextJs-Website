import BrandPortfolio from "@/components/home/BrandPortfolio";
import BusinessSectors from "@/components/home/BusinessSectors";
import FinalCta from "@/components/home/FinalCta";
import Hero from "@/components/home/Hero";
import IndiaRelevance from "@/components/home/IndiaRelevance";
import OperatingJourney from "@/components/home/OperatingJourney";
import Partnerships from "@/components/home/Partnerships";
import PracticalQuestions from "@/components/home/PracticalQuestions";
import Standards from "@/components/home/Standards";
import { canonical } from "@/lib/site";

export const metadata = canonical("/");

// H09 "News and Perspectives" is left out until real articles are approved, as the spec requires.
export default function HomePage() {
  return (
    <>
      <Hero />
      <BusinessSectors />
      <BrandPortfolio />
      <Partnerships />
      <OperatingJourney />
      <IndiaRelevance />
      <Standards />
      <PracticalQuestions />
      <FinalCta />
    </>
  );
}

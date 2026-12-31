import type { Metadata } from "next";
import Publications from "@/components/insights/Publications";
import QuestionFinder from "@/components/insights/QuestionFinder";
import NextStep from "@/components/ui/NextStep";
import PageHero from "@/components/ui/PageHero";
import { canonical } from "@/lib/site";

export const metadata: Metadata = { title: "Common Questions", description: "Plain answers about Zoiko Enterprises: the company, its planned brands, quality and manufacturing, and how to work with it.", ...canonical("/insights/") };

export default function InsightsPage() {
  return (
    <>
      <PageHero title="Good questions, plain answers." intro="What the company is, what is planned, and how to work with us." />
      <QuestionFinder />
      <Publications />
      <NextStep title="Didn’t find your answer?" primary={{ label: "Contact us", href: "/contact/" }} />
    </>
  );
}

import type { Metadata } from "next";
import StageList from "@/components/operations/StageList";
import ArrowLink from "@/components/ui/ArrowLink";
import NextStep from "@/components/ui/NextStep";
import PageHero from "@/components/ui/PageHero";
import Picture from "@/components/ui/Picture";
import TopicRows from "@/components/ui/TopicRows";
import { canonical } from "@/lib/site";

export const metadata: Metadata = { title: "Operations", description: "How Zoiko Enterprises intends to move ideas to market: product development, digital operations, quality checkpoints, manufacturing partnerships and market access.", ...canonical("/operations/") };

const topics = [
  { id: "product-development", title: "Product Development", body: "Work starts with a documented need and a target audience, then moves into proposition and specification.", points: ["Concept testing with the intended customer in mind", "Brand architecture that keeps each proposition distinct", "Product, experience and regulatory requirements written down before sourcing"] },
  { id: "digital-operations", title: "Digital Operations", body: "Technology is meant to connect physical products to better decisions, using Zoiko Group digital capabilities.", points: ["Planning and operational workflows where they are deployed", "Measurement that feeds back into product decisions", "The contracting entity specified for each service"], extra: <ArrowLink href="/partnerships/?purpose=technology#enquiry">Propose a technology collaboration</ArrowLink> },
  { id: "quality-approach", title: "Quality Approach", body: "The intended model uses documented checkpoints, with a named owner for each decision.", points: ["Product specifications and partner qualification", "Relevant regulatory review for each product", "Recorded tests and claim substantiation before anything is published"], extra: <ArrowLink href="/responsibility/#quality">Quality and product safety</ArrowLink> },
  { id: "manufacturing-partnerships", title: "Manufacturing Partnerships", body: "Our approach is to work with qualified third-party production partners. We do not claim to own or operate factories.", points: ["Contracts, owners and technical specifications agreed up front", "Vendor checks before production", "Manufacturer and responsible-entity details published per product after sign-off"], extra: <ArrowLink href="/partnerships/?purpose=manufacturing#enquiry">Propose a manufacturing capability</ArrowLink> },
  { id: "supply-chain", title: "Supply Chain & Market Access", body: "A product is ready to launch only when its channel, information and support are ready too.", points: ["Partner channels and India market pathways", "Packaging, legal terms and support readiness checked before launch", "Export considered only where actual eligibility exists"] },
];

export default function OperationsPage() {
  return (
    <>
      <PageHero title="From first insight to market, step by step." intro="This is our intended operating model. It describes how we plan to work, not a list of past results." visual={<Picture name="tech" priority sizes="(min-width: 1024px) 50vw, 100vw" alt="Illustration of stacked glass layers holding connected blocks" />} />
      <TopicRows topics={topics} />
      <section id="how-we-work" className="section bg-mist" aria-labelledby="stages-title">
        <div className="wrap"><h2 id="stages-title" data-reveal className="mb-12">Six stages, six evidence gates</h2><StageList /></div>
      </section>
      <NextStep title="Have a capability that belongs in this model?" primary={{ label: "Partner With Us", href: "/partnerships/" }} />
    </>
  );
}

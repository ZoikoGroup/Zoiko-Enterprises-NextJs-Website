import type { Metadata } from "next";
import ArrowLink from "@/components/ui/ArrowLink";
import NextStep from "@/components/ui/NextStep";
import PageHero from "@/components/ui/PageHero";
import Picture from "@/components/ui/Picture";
import TopicRows from "@/components/ui/TopicRows";
import { canonical } from "@/lib/site";

export const metadata: Metadata = { title: "Responsibility", description: "How Zoiko Enterprises intends to handle product safety, responsible sourcing, people and culture, ethics and privacy.", ...canonical("/responsibility/") };

const topics = [
  { id: "quality", title: "Quality & Product Safety", body: "We aim to apply clear responsibilities and product-specific quality checks before anything reaches a customer.", points: ["Product specifications, partner qualification and relevant regulatory review", "Documented approval checkpoints with a named owner", "Certificates and claims published only once verified for the responsible product and entity"], extra: <ArrowLink href="/operations/#quality-approach">See the quality approach</ArrowLink> },
  { id: "sourcing", title: "Responsible Sourcing", body: "These are the partner standards we intend to work to with manufacturers and suppliers.", points: ["Accurate information about capability, licenses and origin", "Traceability requirements agreed as part of qualification", "Clear responsibilities, quality checkpoints and escalation points"], extra: <ArrowLink href="/partnerships/#manufacturing">Manufacturing & Supply route</ArrowLink> },
  { id: "people", title: "People & Culture", body: "We want to reflect the diversity and talent of Bengaluru and wider India in how we work, not only in how we look.", points: ["Clear ownership, so people know what they are accountable for", "Respect for India’s diversity and for local conditions across Asia", "Accurate job information that names the actual employing entity"], extra: <ArrowLink href="/careers/">Careers</ArrowLink> },
  { id: "ethics", title: "Ethics & Privacy", body: "Trust is easier to keep than to win back, so we would rather say less and be right.", points: ["No invented scale, awards, export statistics or certifications", "No false urgency, disguised advertising or pre-ticked marketing", "Only the personal data an enquiry needs"], extra: <ArrowLink href="/privacy/">Privacy notice</ArrowLink> },
  { id: "sustainability", title: "Sustainability Approach", body: "We have not published environmental targets, because we do not yet have results to measure them against.", points: ["Materials, packaging and transport considered while a product is being specified", "Environmental claims published only with evidence behind them", "Targets added here once they can be measured"], extra: <ArrowLink href="/responsibility/#sourcing">Responsible sourcing</ArrowLink> },
];

export default function ResponsibilityPage() {
  return (
    <>
      <PageHero title="Say only what we can support." intro="These are the standards we are building into the business. We will add evidence here as it is verified." visual={<Picture name="zoikoderm" priority sizes="(min-width: 1024px) 50vw, 100vw" alt="Concept illustration of a pump bottle and stacked soap bars" />} />
      <TopicRows topics={topics} />
      <NextStep title="Have a question about how we work?" primary={{ label: "Contact us", href: "/contact/" }} secondary={{ label: "Common questions", href: "/insights/" }} />
    </>
  );
}

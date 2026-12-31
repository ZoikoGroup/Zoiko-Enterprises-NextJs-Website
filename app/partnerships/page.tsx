import type { Metadata } from "next";
import Link from "next/link";
import EnquiryForm from "@/components/partnerships/EnquiryForm";
import ArrowLink from "@/components/ui/ArrowLink";
import PageHero from "@/components/ui/PageHero";
import Picture from "@/components/ui/Picture";
import TopicRows from "@/components/ui/TopicRows";
import { canonical } from "@/lib/site";

export const metadata: Metadata = { title: "Partnerships", description: "Partnership routes with Zoiko Enterprises for manufacturers, suppliers, retailers, distributors, technology companies and strategic allies in India.", ...canonical("/partnerships/") };

const ask = (p: string) => <ArrowLink href={`/partnerships/?purpose=${p}#enquiry`}>Enquire about this route</ArrowLink>;
const topics = [
  { id: "manufacturing", title: "Manufacturing & Supply", body: "For manufacturers, formulators, packers and ingredient or material suppliers.", points: ["Describe what you make and the capacity you can offer", "List the qualifications and licenses you hold", "Tell us which markets you cover"], extra: ask("manufacturing") },
  { id: "retail", title: "Retail & Distribution", body: "For retailers, distributors and hospitality operators exploring the planned portfolio.", points: ["Share your channels, territory and categories", "Tell us which planned brands interest you", "Territories, products and terms depend on approved launch and contracting"], extra: ask("retail") },
  { id: "technology", title: "Technology Collaborations", body: "For teams that want to build, integrate or operate digital products together.", points: ["Outline the product or system and the problem it solves", "Describe integration needs and data involved", "The contracting entity is confirmed for each service"], extra: ask("technology") },
  { id: "strategic", title: "Strategic Alliances", body: "For organizations considering longer-term commercial collaboration.", points: ["Explain the shared opportunity and what each side brings", "Name the markets it concerns", "Set out how you would measure success"], extra: ask("strategic") },
];

const steps = [
  { title: "Choose your route", body: "Pick the partnership type that matches what you make, sell or build." },
  { title: "Send the essentials", body: "Tell us your capability or interest, the qualifications you hold and your markets." },
  { title: "Review", body: "Your enquiry goes through a documented commercial and regulatory review." },
  { title: "Agree the terms", body: "If there is a fit, owners, responsibilities and terms are set out in a contract." },
];

export default function PartnershipsPage() {
  return (
    <>
      <PageHero title="Bring what you do best. Let’s see where it fits." intro="Pick a route, tell us the essentials, and your enquiry goes to the right purpose from the start." visual={<Picture name="india" priority sizes="(min-width: 1024px) 50vw, 100vw" alt="Illustration of unbranded packs in several sizes in patterned light" />}>
        <Link href="#enquiry" className="btn btn-primary">Start an enquiry</Link>
      </PageHero>
      <TopicRows topics={topics} />
      <section id="how-it-works" className="on-dark section bg-navy text-white" aria-labelledby="how-title">
        <div className="wrap">
          <h2 id="how-title" data-reveal>How partnerships work</h2>
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} data-reveal style={{ "--i": i } as React.CSSProperties}>
                <span className="z-cut grid h-8 w-16 place-items-center bg-saffron-light font-bold text-navy-deep">{i + 1}</span>
                <h3 className="mt-6 text-[1.375rem]">{s.title}</h3>
                <p className="mt-2 text-[#dbe8ee]">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section id="enquiry" className="section bg-mist" aria-labelledby="enquiry-title">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div>
            <h2 id="enquiry-title">Partnership enquiry</h2>
            <p className="lede mt-5">Enquiries do not guarantee onboarding. Assessment follows a documented commercial and regulatory review.</p>
          </div>
          <EnquiryForm messageHint="Your capability or interest, relevant qualifications and the markets you cover." purposes={[{ value: "manufacturing", label: "Manufacturing & Supply" }, { value: "retail", label: "Retail & Distribution" }, { value: "technology", label: "Technology Collaborations" }, { value: "strategic", label: "Strategic Alliances" }]} />
        </div>
      </section>
    </>
  );
}

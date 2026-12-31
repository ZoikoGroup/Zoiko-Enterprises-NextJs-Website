import type { Metadata } from "next";
import EnquiryForm from "@/components/partnerships/EnquiryForm";
import ArrowLink from "@/components/ui/ArrowLink";
import PageHero from "@/components/ui/PageHero";
import { canonical, corporateFacts as f } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: "Contact Zoiko Enterprises in Bengaluru, India about brands, partnerships, media or privacy.", ...canonical("/contact/") };

export default function ContactPage() {
  return (
    <>
      <PageHero title="Tell us what you need." intro="Choose a subject so your message reaches the right purpose." />
      <section className="wrap section grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          <h2 className="text-[1.75rem]">{f.legalName || f.name}</h2>
          <address className="lede mt-4 not-italic">{f.registeredOffice || f.location}</address>
          {f.email && <p className="mt-3"><a href={`mailto:${f.email}`} className="font-semibold text-emerald underline underline-offset-4">{f.email}</a></p>}
          {f.phone && <p className="mt-1"><a href={`tel:${f.phone.replace(/\s/g, "")}`} className="font-semibold text-emerald underline underline-offset-4">{f.phone}</a></p>}
          <div className="mt-8 grid justify-items-start gap-1 border-t border-line pt-6">
            <ArrowLink href="/partnerships/#enquiry">Partnership enquiries</ArrowLink>
            <ArrowLink href="/careers/">Careers</ArrowLink>
            <ArrowLink href="/insights/">Common questions</ArrowLink>
          </div>
        </div>
        <EnquiryForm messageHint="Please leave out sensitive personal information." purposes={[{ value: "general", label: "General question" }, { value: "brands", label: "A brand or product" }, { value: "media", label: "Media" }, { value: "privacy", label: "Privacy or personal data" }, { value: "accessibility", label: "Accessibility" }]} />
      </section>
    </>
  );
}

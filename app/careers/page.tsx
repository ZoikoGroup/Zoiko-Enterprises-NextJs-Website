import type { Metadata } from "next";
import ArrowLink from "@/components/ui/ArrowLink";
import PageHero from "@/components/ui/PageHero";
import { canonical } from "@/lib/site";

export const metadata: Metadata = { title: "Careers", description: "Career opportunities at Zoiko Enterprises in Bengaluru, India.", ...canonical("/careers/") };

export default function CareersPage() {
  return (
    <>
      <PageHero title="Work that starts with a real need." intro="We list only actual openings here, each with the name of the entity that will employ you." />
      <section className="wrap section grid gap-10 lg:grid-cols-2 lg:gap-20">
        <div className="rounded-card bg-mist p-8 lg:p-10">
          <h2 className="text-[1.75rem]">No open roles right now</h2>
          <p className="mt-4 text-slate">When a role opens, it will appear on this page with its location, responsibilities and employing entity.</p>
        </div>
        <div>
          <h2 className="text-[1.75rem]">What to expect when we hire</h2>
          <p className="mt-4 text-slate">An application does not create an employment commitment. Offers come only from the employing entity named in the role.</p>
          <div className="mt-4"><ArrowLink href="/responsibility/#people">People and culture</ArrowLink></div>
        </div>
      </section>
    </>
  );
}

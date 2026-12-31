import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { canonical } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Use", description: "Terms for using the Zoiko Enterprises website.", ...canonical("/terms/") };

export default function TermsPage() {
  return <LegalPage title="Terms of use" intro="Simple terms for using this website." blocks={[
    { title: "Information, not an offer", body: <p>This site describes plans and intentions. Nothing here is an offer to sell a product, an investment invitation or a commitment to enter a partnership.</p> },
    { title: "Names and artwork", body: <p>The Zoiko Enterprises wordmark, brand names and artwork on this site may not be copied or used without permission.</p> },
    { title: "Fair use", body: <p>Please do not misuse the enquiry forms, attempt to disrupt the site or present its content as your own.</p> },
  ]} />;
}

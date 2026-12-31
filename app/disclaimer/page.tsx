import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { canonical } from "@/lib/site";

export const metadata: Metadata = { title: "Disclaimer", description: "How to read brand, product and company information on the Zoiko Enterprises website.", ...canonical("/disclaimer/") };

export default function DisclaimerPage() {
  return <LegalPage title="Disclaimer" intro="How to read the information on this site." blocks={[
    { title: "Planned brands", body: <p>All eight brands are planned. A listing does not mean that a product is launched, authorized or available to buy in India or elsewhere.</p> },
    { title: "Product information", body: <p>Descriptions explain a brand’s intended category. They are not medical, nutritional or dermatological advice, and they make no claim about results.</p> },
    { title: "Illustrations", body: <p>Images are original concept illustrations. They do not show final products, packaging, premises or facilities.</p> },
    { title: "Zoiko Group", body: <p>References to the Zoiko Group ecosystem do not mean that every group company is a branch of Zoiko Enterprises, or that their certifications apply to it.</p> },
  ]} />;
}

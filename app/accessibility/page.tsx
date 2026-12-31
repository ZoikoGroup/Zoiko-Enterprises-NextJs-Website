import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/legal/LegalPage";
import { canonical } from "@/lib/site";

export const metadata: Metadata = { title: "Accessibility Statement", description: "The accessibility target and features of the Zoiko Enterprises website.", ...canonical("/accessibility/") };

export default function AccessibilityPage() {
  return <LegalPage title="Accessibility statement" intro="We want everyone to be able to use this site. Our target is WCAG 2.2 level AA." blocks={[
    { title: "What to expect", body: <p>Menus, forms and questions are built to work with a keyboard. Text can be enlarged and pages adapt to small screens. If your device asks for reduced motion, the opening animation, page transitions and scroll effects are switched off.</p> },
    { title: "Status", body: <p>WCAG 2.2 AA is a target, not a certification. An independent audit has not yet been carried out.</p> },
    { title: "Tell us about a problem", body: <p>Use the <Link href="/contact/?purpose=accessibility">contact page</Link> and choose “Accessibility”. Include the page and what you were trying to do.</p> },
  ]} />;
}

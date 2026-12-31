import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/legal/LegalPage";
import { canonical } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Notice", description: "What personal data the Zoiko Enterprises website handles, and why.", ...canonical("/privacy/") };

export default function PrivacyPage() {
  return <LegalPage title="Privacy notice" intro="This notice covers this website. It describes what the site does today." blocks={[
    { title: "What we collect", body: <p>Only what you type into an enquiry form: the subject, your name, your email address, your company if you add it, and your message. Please leave out sensitive personal information.</p> },
    { title: "Why we use it", body: <p>To read, route and answer your enquiry. We do not use it for marketing, and there are no pre-ticked choices anywhere on this site.</p> },
    { id: "cookies", title: "Cookie choices", body: <p>This site sets no advertising or analytics cookies, so there is nothing to opt out of. It keeps one note in your browser’s session storage, which records that the opening animation has played. Your browser clears it when you close the tab.</p> },
    { title: "Your requests", body: <p>To ask about, correct or delete details you sent us, use the <Link href="/contact/?purpose=privacy">contact page</Link> and choose “Privacy or personal data”.</p> },
  ]} />;
}

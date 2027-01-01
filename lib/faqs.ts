export type Faq = { q: string; a: string };
export type FaqGroup = { id: string; title: string; items: Faq[] };

/** The 18 stakeholder answers from ZE-IN-WEB-ABOUT-002, section 12, in public-facing wording. */
export const faqGroups: FaqGroup[] = [
  { id: "company", title: "The company", items: [
    { q: "What is Zoiko Enterprises?", a: "Zoiko Enterprises is an India-based platform being established within the Zoiko Group ecosystem to develop and commercialize consumer brands and support connected digital and commercial operations. The exact legal-entity description will be finalized once incorporation records are verified." },
    { q: "Why was it created?", a: "Its purpose is to connect product ideas with market understanding, responsible partners, digital capabilities and distribution routes, so that promising propositions can be evaluated and delivered coherently rather than fragmented across disconnected activities." },
    { q: "What is your vision?", a: "Our vision is to become a trusted India-based enterprise linking Asian ingenuity with global opportunity, recognized for relevant products, dependable partnerships and long-term value." },
    { q: "What is your mission?", a: "Our mission is to develop, validate, commercialize and support distinctive consumer brands and technology-enabled businesses through India-first insight, accountable partnerships and transparent operating standards." },
    { q: "Who owns Zoiko Enterprises?", a: "The business is intended to operate in the Zoiko Group ecosystem. We will publish any specific ownership or shareholding statement only after the group and India corporate records have been verified." },
    { q: "Is Zoiko Enterprises the same as Zoiko Industries?", a: "No, the names are not interchangeable. Any transition of operations, staff, assets, contracts or legal obligations is governed by its own approved documentation, and our public statements will reflect the verified position." },
    { q: "Where is Zoiko Enterprises based?", a: "The business is centered in Bengaluru, Karnataka, India. Registered-office details will be published once incorporation and address evidence match the official filing." },
    { q: "Does the company operate outside India?", a: "Zoiko Enterprises is designed with international opportunity in view and is connected to the broader Zoiko Group ecosystem. We will disclose country presence, offices, exports and distribution rights only when they are established." },
  ] },
  { id: "brands", title: "Brands and products", items: [
    { q: "What sectors do you work in?", a: "The planned portfolio covers skincare and personal care, nutrition and wellness, food and beverages, with related technology, product-development and commercial-partnership capabilities." },
    { q: "What brands are in the portfolio?", a: "The planned portfolio comprises Dermisque, Kallyv, ZoikoDerm, Supremo Nutrition, Noxx Caribbean Taste, Noxx Patties, Noxx Chicken and GingerNoxx. Availability and market authorization may differ by brand." },
    { q: "Are the products available to purchase?", a: "Not all planned brands or products are necessarily launched. Each brand shows its actual status on this site, and we will point customers only to verified official sales or authorized distribution channels." },
    { q: "How are Dermisque and ZoikoDerm different?", a: "Dermisque is positioned around premium skincare. ZoikoDerm focuses on functional cleansing, hygiene and everyday skin care, including bar and liquid soaps and lotions." },
  ] },
  { id: "quality", title: "Quality and manufacturing", items: [
    { q: "Do you own factories or manufacture directly?", a: "Our operating approach is to work with qualified third-party manufacturing and supply partners. We do not claim ownership of facilities or manufacturing licenses." },
    { q: "How will you manage product safety and quality?", a: "The intended model uses product specifications, partner qualification, relevant regulatory review and documented approval checkpoints. Product claims and certificates are published only after they are verified for the responsible product and entity." },
  ] },
  { id: "working", title: "Working with us", items: [
    { q: "Can manufacturers or suppliers work with Zoiko?", a: "Potential partners can use the Manufacturing & Supply route to describe capabilities, relevant qualifications and market coverage. Enquiries do not guarantee onboarding; assessment follows documented commercial and regulatory review." },
    { q: "Can retailers and distributors become partners?", a: "Yes, retailers and distributors may express interest through the dedicated partnership route. Specific territories, available products and terms depend on approved launch and contracting arrangements." },
    { q: "How can I apply for a job?", a: "Visit the Careers page for actual openings and the identified employing entity. We do not list speculative vacancies, and an application does not create an employment commitment." },
    { q: "How can I contact the company or raise a privacy query?", a: "Use the Contact and Privacy pages. Verified corporate contact details, enquiry routing and data rights information will be shown as the legal and operational setup is completed." },
  ] },
];
const [company, brands, quality, working] = faqGroups;
/** The same answers in the four groups of the About Us design. */
export const aboutFaqGroups: FaqGroup[] = [
  company,
  { ...brands, items: [...brands.items, ...quality.items] },
  { id: "partners", title: "Partners", items: working.items.slice(0, 2) },
  { id: "careers", title: "Careers and contact", items: working.items.slice(2) },
];

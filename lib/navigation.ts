import type { ArtName } from "./artwork";
import { brands } from "./brands";
import { businesses } from "./businesses";

export type NavLink = { label: string; href: string; status?: string };
export type NavGroup = { heading: string; links: NavLink[] };
export type NavItem = {
  label: string; href: string; id: string;
  /** Picture card at the left of the dropdown. Use `photo` for a file in /public/dropdown, or `image` for site artwork.
      `focus` is the CSS object-position of the crop. */
  card: { title: string; text: string; focus?: string } & ({ photo: string; image?: never } | { image: ArtName; photo?: never });
  groups: [NavGroup, NavGroup, NavGroup];
};

const brandLinks = (filter: (c: string) => boolean): NavLink[] =>
  brands.filter((b) => filter(b.category)).map((b) => ({ label: b.name, href: `/brands/#${b.slug}`, status: b.status }));
const businessLinks = (...slugs: string[]): NavLink[] =>
  businesses.filter((b) => slugs.includes(b.slug)).map((b) => ({ label: b.name, href: `/businesses/#${b.slug}` }));

/** Every dropdown has one picture card and three columns, so all seven share the same size. */
export const mainNav: NavItem[] = [
  {
    label: "Company", href: "/about-us/", id: "company",
    card: { title: "About Us overview", text: "Who we are, why we exist, how we operate and what makes us different.", photo: "/dropdown/company-overview.png" },
    groups: [
      { heading: "Our Company", links: [
        { label: "Overview", href: "/about-us/#our-company" },
        { label: "Purpose, Vision & Mission", href: "/about-us/#purpose" },
        { label: "Problems We Address", href: "/about-us/#problems" },
        { label: "Our Differentiators", href: "/about-us/#differentiators" },
      ] },
      { heading: "Our Approach", links: [
        { label: "Operating Model", href: "/about-us/#operating-model" },
        { label: "Governance & Accountability", href: "/about-us/#governance" },
        { label: "India & Asia Outlook", href: "/about-us/#india-asia" },
        { label: "FAQs", href: "/about-us/#questions" },
      ] },
      { heading: "Next Steps", links: [
        { label: "Explore Our Company", href: "/about-us/#what-we-do" },
        { label: "Contact Zoiko Enterprises", href: "/contact/" },
      ] },
    ],
  },
  {
    label: "Businesses", href: "/businesses/", id: "businesses",
    card: { title: "Businesses overview", text: "Five lines of business, from everyday consumer care to enterprise capabilities.", photo: "/dropdown/businesses-overview.png" },
    groups: [
      { heading: "Consumer Businesses", links: businessLinks("beauty-personal-care", "nutrition-wellness", "food-hospitality") },
      { heading: "Enterprise Capabilities", links: businessLinks("technology-digital", "trade-distribution") },
      { heading: "Explore", links: [
        { label: "Business Portfolio", href: "/businesses/" },
        { label: "Explore Our Brands", href: "/brands/" },
      ] },
    ],
  },
  {
    label: "Brands", href: "/brands/", id: "brands",
    card: { title: "Brands overview", text: "Eight planned brands across personal care, wellness, food and drinks. None are on sale yet.", photo: "/dropdown/brands-overview.png" },
    groups: [
      { heading: "Beauty, Care & Wellness", links: brandLinks((c) => c !== "Food & Hospitality") },
      { heading: "Food & Hospitality", links: brandLinks((c) => c === "Food & Hospitality") },
      { heading: "All Brands", links: [
        { label: "Brand Portfolio", href: "/brands/" },
        { label: "Brand Launch Updates", href: "/insights/#news" },
      ] },
    ],
  },
  {
    label: "Operations", href: "/operations/", id: "operations",
    card: { title: "Operations overview", text: "How we plan, develop and deliver, with qualified partners.", photo: "/dropdown/operations-overview.png" },
    groups: [
      { heading: "Design & Delivery", links: [
        { label: "Product Development", href: "/operations/#product-development" },
        { label: "Digital Operations", href: "/operations/#digital-operations" },
      ] },
      { heading: "Quality & Execution", links: [
        { label: "Quality Approach", href: "/operations/#quality-approach" },
        { label: "Manufacturing Partnerships", href: "/operations/#manufacturing-partnerships" },
        { label: "Supply Chain & Market Access", href: "/operations/#supply-chain" },
      ] },
      { heading: "Learn More", links: [
        { label: "How We Work", href: "/operations/#how-we-work" },
        { label: "Discuss Your Capability", href: "/partnerships/?purpose=manufacturing#enquiry" },
      ] },
    ],
  },
  {
    label: "Partnerships", href: "/partnerships/", id: "partnerships",
    card: { title: "Partnerships overview", text: "Find the right route for your business and send a focused enquiry.", photo: "/dropdown/partnerships-overview.png" },
    groups: [
      { heading: "Who We Partner With", links: [
        { label: "Manufacturing & Supply", href: "/partnerships/#manufacturing" },
        { label: "Retail & Distribution", href: "/partnerships/#retail" },
        { label: "Technology Collaborations", href: "/partnerships/#technology" },
        { label: "Strategic Alliances", href: "/partnerships/#strategic" },
      ] },
      { heading: "Engagement Process", links: [
        { label: "How Partnerships Work", href: "/partnerships/#how-it-works" },
        { label: "Partnership Enquiry", href: "/partnerships/#enquiry" },
      ] },
      { heading: "Direct Contact", links: [
        { label: "Partner With Us", href: "/partnerships/#enquiry" },
        { label: "Contact the Team", href: "/contact/" },
      ] },
    ],
  },
  {
    label: "Responsibility", href: "/responsibility/", id: "responsibility",
    card: { title: "Responsibility overview", text: "The standards we intend to be held to, stated plainly.", image: "zoikoderm", focus: "50% 60%" },
    groups: [
      { heading: "Our Standards", links: [
        { label: "Quality & Product Safety", href: "/responsibility/#quality" },
        { label: "Responsible Sourcing", href: "/responsibility/#sourcing" },
      ] },
      { heading: "People & Trust", links: [
        { label: "People & Culture", href: "/responsibility/#people" },
        { label: "Ethics & Privacy", href: "/responsibility/#ethics" },
      ] },
      { heading: "Learn More", links: [
        { label: "Privacy Notice", href: "/privacy/" },
        { label: "Accessibility", href: "/accessibility/" },
      ] },
    ],
  },
  {
    label: "Insights", href: "/insights/", id: "insights",
    card: { title: "Insights overview", text: "Straight answers to common questions about the company and its plans.", image: "kallyv", focus: "50% 55%" },
    groups: [
      { heading: "Company & Brands", links: [
        { label: "The Company", href: "/insights/#company" },
        { label: "Brands & Products", href: "/insights/#brands" },
      ] },
      { heading: "Quality & Partners", links: [
        { label: "Quality & Manufacturing", href: "/insights/#quality" },
        { label: "Working With Us", href: "/insights/#working" },
      ] },
      { heading: "Explore", links: [
        { label: "All Questions", href: "/insights/" },
        { label: "Ask a Question", href: "/contact/" },
      ] },
    ],
  },
];

export const partnerHref = "/partnerships/#enquiry";

export const footerColumns: { heading: string; links: NavLink[] }[] = [
  { heading: "Company", links: [
    { label: "Company Overview", href: "/about-us/" },
    { label: "Our Story", href: "/about-us/#our-story" },
    { label: "Purpose, Vision & Mission", href: "/about-us/#purpose" },
    { label: "Our Differentiators", href: "/about-us/#differentiators" },
    { label: "Leadership", href: "/about-us/#leadership" },
    { label: "Group Alignment", href: "/about-us/#group-alignment" },
    { label: "Governance & Ethics", href: "/about-us/#governance" },
    { label: "Careers", href: "/careers/" },
  ] },
  { heading: "Businesses", links: [{ label: "Business Portfolio", href: "/businesses/" }, ...businessLinks(...businesses.map((b) => b.slug))] },
  { heading: "Brands", links: [{ label: "All Brands", href: "/brands/" }, ...brandLinks(() => true)] },
  { heading: "Operations", links: [
    { label: "Operations Overview", href: "/operations/" },
    { label: "Product Development", href: "/operations/#product-development" },
    { label: "Digital Operations", href: "/operations/#digital-operations" },
    { label: "Quality & Regulatory Approach", href: "/operations/#quality-approach" },
    { label: "Manufacturing Partnerships", href: "/operations/#manufacturing-partnerships" },
    { label: "Supply Chain & Market Access", href: "/operations/#supply-chain" },
  ] },
  { heading: "Partnerships", links: [
    { label: "Partnership Overview", href: "/partnerships/" },
    { label: "Manufacturing & Supply", href: "/partnerships/#manufacturing" },
    { label: "Retail & Distribution", href: "/partnerships/#retail" },
    { label: "Technology Collaboration", href: "/partnerships/#technology" },
    { label: "Strategic Alliances", href: "/partnerships/#strategic" },
    { label: "How Partnerships Work", href: "/partnerships/#how-it-works" },
    { label: "Partner Enquiry", href: "/partnerships/#enquiry" },
  ] },
  { heading: "Responsibility", links: [
    { label: "Responsibility Overview", href: "/responsibility/" },
    { label: "Quality & Product Safety", href: "/responsibility/#quality" },
    { label: "Responsible Sourcing", href: "/responsibility/#sourcing" },
    { label: "People & Culture", href: "/responsibility/#people" },
    { label: "Ethics & Privacy", href: "/responsibility/#ethics" },
    { label: "Sustainability Approach", href: "/responsibility/#sustainability" },
  ] },
  { heading: "Insights", links: [
    { label: "Insights Overview", href: "/insights/" },
    { label: "News & Announcements", href: "/insights/#news" },
    { label: "Company Perspectives", href: "/insights/#perspectives" },
    { label: "Brand Stories", href: "/insights/#stories" },
    { label: "Reports & Publications", href: "/insights/#reports" },
    { label: "Media Resources", href: "/insights/#media" },
  ] },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy & Data Protection", href: "/privacy/" }, { label: "Terms of Use", href: "/terms/" }, { label: "Cookie Choices", href: "/privacy/#cookies" },
  { label: "Disclaimer", href: "/disclaimer/" }, { label: "Accessibility", href: "/accessibility/" }, { label: "Sitemap", href: "/site-map/" },
];

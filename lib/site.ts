export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "";
export const enquiryEndpoint = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT || "";

/** Canonical link, only once the real domain has been configured. */
export const canonical = (path: string) => (siteUrl ? { alternates: { canonical: `${siteUrl}${path}` } } : {});

/**
 * Corporate facts shown to the public. Leave a value empty until legal has
 * verified it: empty items are hidden, never shown as "pending".
 */
export const corporateFacts = {
  name: "Zoiko Enterprises",
  group: "Part of the Zoiko Group ecosystem",
  location: "Bengaluru, Karnataka, India",
  legalName: "",
  registeredOffice: "",
  /** Shown in the footer until registeredOffice is confirmed. */
  indiaOffice: "No. 58, Bikasipura Main Road, JCI Layout, Yellechenahalli, Bengaluru, Karnataka 560023, India (intended registered office)",
  cin: "",
  gstin: "",
  email: "",
  phone: "",
  groupUrl: "",
};

/** Official accounts. An icon is shown for each, and becomes a link once its full https:// address is added. */
export const socialLinks = [
  { name: "LinkedIn", url: "" }, { name: "Instagram", url: "" }, { name: "Facebook", url: "" }, { name: "YouTube", url: "" }, { name: "X", url: "" },
];

/** Zoiko Group offices, as supplied in the footer design. */
export const groupOffices = [
  { title: "Global Headquarters", flag: "US", country: "United States", lines: ["1401 21st Street, Suite R", "Sacramento, CA 95811"] },
  { title: "European Headquarters", flag: "GB", country: "United Kingdom", lines: ["167–169 Great Portland Street", "5th Floor, London W1W 5PF"] },
  { title: "Pan-African Headquarters", flag: "ZA", country: "South Africa", lines: ["9th Floor, 5th Street, Sandhurst", "Sandton, Johannesburg, Gauteng 2196"] },
  { title: "Pan-Asian Headquarters", flag: "IN", country: "India", lines: ["2nd Floor, 7th Main Road II Stage,", "Hoysala Nagar, Indiranagar", "Bengaluru, Karnataka 560038"] },
];

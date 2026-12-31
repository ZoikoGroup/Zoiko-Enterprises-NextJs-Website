import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";
const paths = ["/", "/about-us/", "/businesses/", "/brands/", "/operations/", "/partnerships/", "/responsibility/", "/insights/", "/careers/", "/contact/", "/privacy/", "/terms/", "/accessibility/", "/disclaimer/", "/site-map/"];

// Stays empty until NEXT_PUBLIC_SITE_URL is set to the confirmed domain.
export default function sitemap(): MetadataRoute.Sitemap {
  return siteUrl ? paths.map((p) => ({ url: `${siteUrl}${p}` })) : [];
}

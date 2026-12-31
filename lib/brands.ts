export type BrandCategory = "Beauty & Personal Care" | "Nutrition & Wellness" | "Food & Hospitality";
export type Brand = {
  slug: string; name: string; concept: string; detail: string; category: BrandCategory; status: "Planned";
  image: string; alt: string;
  /** File name in /public/home, without its extension. */
  photo: string;
};

export const brands: Brand[] = [
  { slug: "dermisque", name: "Dermisque", concept: "Premium skincare", detail: "Premium skincare for a considered daily routine.", category: "Beauty & Personal Care", status: "Planned", image: "dermisque", alt: "Concept illustration: amber serum bottle and open cream jar", photo: "dermisque-website" },
  { slug: "kallyv", name: "Kallyv", concept: "Sun protection skincare", detail: "Sun protection and photoprotection skincare.", category: "Beauty & Personal Care", status: "Planned", image: "kallyv", alt: "Concept illustration: two sun care tubes in warm light", photo: "kallyv-website" },
  { slug: "zoikoderm", name: "ZoikoDerm", concept: "Cleansing, soaps and lotions", detail: "Functional cleansing: bar and liquid soaps, lotions and care.", category: "Beauty & Personal Care", status: "Planned", image: "zoikoderm", alt: "Concept illustration: pump bottle, stacked soap bars and bubbles", photo: "zoikoderm-website" },
  { slug: "supremo-nutrition", name: "Supremo Nutrition", concept: "Nutrition and wellness", detail: "Nutrition and wellness products for daily life.", category: "Nutrition & Wellness", status: "Planned", image: "supremo", alt: "Concept illustration: nutrition tub, powder scoop and capsules", photo: "supremo-nutrition-website" },
  { slug: "noxx-caribbean-taste", name: "Noxx Caribbean Taste", concept: "Caribbean-inspired dining", detail: "Caribbean-inspired food experiences.", category: "Food & Hospitality", status: "Planned", image: "caribbean", alt: "Concept illustration: rice bowl with beans, plantain and seasoned chunks", photo: "noxx-caribbean-taste-website" },
  { slug: "noxx-patties", name: "Noxx Patties", concept: "Primarily ready-to-eat patties", detail: "Caribbean-inspired patties, primarily ready to eat.", category: "Food & Hospitality", status: "Planned", image: "patties", alt: "Concept illustration: three golden crimped patties", photo: "noxx-patties-website" },
  { slug: "noxx-chicken", name: "Noxx Chicken", concept: "Chicken-based quick service", detail: "Chicken-based quick-service dining.", category: "Food & Hospitality", status: "Planned", image: "chicken", alt: "Concept illustration: striped bucket of crisp chicken", photo: "noxx-chicken-website" },
  { slug: "gingernoxx", name: "GingerNoxx", concept: "Ginger-led beverages", detail: "A ginger-led beverage concept.", category: "Food & Hospitality", status: "Planned", image: "ginger", alt: "Concept illustration: ginger drink bottle, iced glass and ginger root", photo: "gingernoxx-website" },
];

export const brandCategories: BrandCategory[] = ["Beauty & Personal Care", "Nutrition & Wellness", "Food & Hospitality"];

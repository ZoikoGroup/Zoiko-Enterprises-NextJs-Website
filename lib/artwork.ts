/** Original rendered artwork. Replace a file set in /public/images to swap in approved photography. */
const card = { width: 1440, height: 1080, widths: [480, 960, 1440] };
export const artwork = {
  hero: { width: 2560, height: 1440, widths: [1280, 1920, 2560] },
  heromobile: { width: 1200, height: 1200, widths: [600, 1200] },
  about: { width: 1920, height: 1280, widths: [640, 1280, 1920] },
  india: { width: 1600, height: 1200, widths: [640, 1200, 1600] },
  dermisque: card, kallyv: card, zoikoderm: card, supremo: card, caribbean: card,
  patties: card, chicken: card, ginger: card, tech: card, trade: card,
} as const satisfies Record<string, { width: number; height: number; widths: readonly number[] }>;
export type ArtName = keyof typeof artwork;

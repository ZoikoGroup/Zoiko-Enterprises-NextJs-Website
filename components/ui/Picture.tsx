import type { CSSProperties } from "react";
import { artwork, type ArtName } from "@/lib/artwork";

type Props = { name: ArtName; alt: string; sizes: string; className?: string; priority?: boolean; style?: CSSProperties };

/** Responsive WebP artwork from /public/images. Sizes live in lib/artwork.ts. */
export default function Picture({ name, alt, sizes, className = "", priority, style }: Props) {
  const a = artwork[name];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/images/${name}-${a.widths[1] ?? a.widths[0]}.webp`}
      srcSet={a.widths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(", ")}
      sizes={sizes} width={a.width} height={a.height} alt={alt} style={style}
      loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async"
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

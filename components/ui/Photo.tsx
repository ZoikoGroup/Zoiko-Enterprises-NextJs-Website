import type { CSSProperties } from "react";

type Props = { name: string; folder?: "home" | "about-us"; alt?: string; className?: string; priority?: boolean; style?: CSSProperties };

/** A photo from /public/home or /public/about-us, by file name without its extension. See scripts/optimize-images.mjs. */
export default function Photo({ name, folder = "home", alt = "", className = "", priority, style }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/images/${folder}/${name}.webp`} alt={alt} style={style} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async" className={`h-full w-full object-cover ${className}`} />
  );
}

import type { CSSProperties } from "react";

type Props = { name: string; alt?: string; className?: string; priority?: boolean; style?: CSSProperties };

/** A photo from /public/home, by file name without its extension. See scripts/optimize-images.mjs. */
export default function Photo({ name, alt = "", className = "", priority, style }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/images/home/${name}.webp`} alt={alt} style={style} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async" className={`h-full w-full object-cover ${className}`} />
  );
}

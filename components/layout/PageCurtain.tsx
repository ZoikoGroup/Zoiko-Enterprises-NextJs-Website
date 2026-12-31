"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

const COVER_MS = 540;

/** Sweeps three Z-angled bands over the screen while the next page loads. Links stay real links. */
export default function PageCurtain() {
  const router = useRouter();
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  const open = () => {
    const el = ref.current;
    if (!el || el.dataset.phase !== "cover") return;
    timers.current.forEach(clearTimeout);
    el.dataset.phase = "open";
    timers.current = [window.setTimeout(() => { el.dataset.phase = ""; }, 750)];
  };

  useEffect(() => {
    const id = window.setTimeout(open, 60);
    return () => clearTimeout(id);
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a");
      if (!a || a.target || a.hasAttribute("download") || a.origin !== location.origin) return;
      const tidy = (p: string) => p.replace(/\/$/, "");
      if (tidy(a.pathname) === tidy(location.pathname)) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches || !ref.current) return;

      e.preventDefault();
      if (ref.current.dataset.phase === "cover") return;
      const to = a.pathname + a.search + a.hash;
      router.prefetch(to);
      ref.current.dataset.phase = "cover";
      timers.current.forEach(clearTimeout);
      timers.current = [
        window.setTimeout(() => router.push(to), COVER_MS),
        // Never leave a visitor behind the curtain if a page is slow or fails.
        window.setTimeout(open, 5000),
      ];
    };
    // Capture phase, so this runs before next/link handles the click.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  return (
    <div ref={ref} className="curtain" aria-hidden="true">
      <i /><i /><i />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icon.png" alt="" width={192} height={192} />
    </div>
  );
}

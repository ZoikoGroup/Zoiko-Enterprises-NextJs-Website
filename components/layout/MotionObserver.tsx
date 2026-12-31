"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Reveals [data-reveal] elements as they scroll in. Items already on screen are left alone. */
export default function MotionObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const show = (el: Element) => { el.classList.remove("pre"); io.unobserve(el); };
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) show(en.target); }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    // A clipped picture would only start loading once it opens, so fetch it a little earlier.
    const near = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      near.unobserve(en.target);
      en.target.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => { img.loading = "eager"; });
    }), { rootMargin: "900px 0px" });
    // A fast jump can skip past items between observer checks; catch anything left behind.
    let sweep = 0;
    const onScroll = () => {
      clearTimeout(sweep);
      sweep = window.setTimeout(() => pending.forEach((el) => {
        if (el.classList.contains("pre") && el.getBoundingClientRect().top < innerHeight) show(el);
      }), 120);
    };
    const showAll = () => pending.forEach(show);
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const pending: HTMLElement[] = [];
    items.forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) pending.push(el); });
    pending.forEach((el) => {
      el.style.transitionDuration = "0s";
      el.classList.add("pre");
      near.observe(el);
    });
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("beforeprint", showAll);
    // Next frame: restore the transition, then start watching.
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => {
      pending.forEach((el) => { el.style.transitionDuration = ""; io.observe(el); });
    }));
    return () => { cancelAnimationFrame(raf); clearTimeout(sweep); removeEventListener("scroll", onScroll); removeEventListener("beforeprint", showAll); io.disconnect(); near.disconnect(); pending.forEach((el) => { el.classList.remove("pre"); el.style.transitionDuration = ""; }); };
  }, [pathname]);

  return null;
}

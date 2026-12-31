"use client";

import { ArrowRight, ChevronDown, MapPin, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import MenuPanel, { PlannedPill } from "@/components/layout/MenuPanel";
import { mainNav, partnerHref } from "@/lib/navigation";

type MenuState = { id: string | null; /** The menu that was open just before, when moving straight between two. */ from: string | null };
const place = (id: string | null) => mainNav.findIndex((n) => n.id === id);
const same = (a: string, b: string) => a.replace(/\/$/, "") === b.replace(/\/$/, "");

const divider = <span aria-hidden="true" className="mx-3 h-3.5 w-px bg-white/35 sm:mx-4" />;

export default function Header() {
  const pathname = usePathname();
  const [{ id: open, from }, setMenu] = useState<MenuState>({ id: null, from: null });
  const [marker, setMarker] = useState({ left: 0, width: 0 });
  const swap = open && from ? (place(open) > place(from) ? "next" : "prev") : undefined;
  const setOpen = (next: string | null | ((cur: string | null) => string | null)) =>
    setMenu((m) => { const id = typeof next === "function" ? next(m.id) : next; return id === m.id ? m : { id, from: id ? m.id : null }; });
  const [mobile, setMobile] = useState(false);
  const root = useRef<HTMLElement>(null);
  const timer = useRef<number>(0);
  const openedByHover = useRef(0);

  useEffect(() => { setOpen(null); setMobile(false); }, [pathname]);

  // Slide the saffron marker under the open item.
  useEffect(() => {
    if (!open) return;
    const measure = () => {
      const el = document.getElementById(`toggle-${open}`)?.parentElement;
      const bar = el?.closest("[data-bar]");
      if (el && bar) { const r = el.getBoundingClientRect(); setMarker({ left: r.left - bar.getBoundingClientRect().left, width: r.width }); }
    };
    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, [open]);

  useEffect(() => {
    const away = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) { setOpen(null); setMobile(false); } };
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen((cur) => { if (cur) document.getElementById(`toggle-${cur}`)?.focus(); return null; });
      setMobile((cur) => { if (cur) document.getElementById("menu-button")?.focus(); return false; });
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", key); clearTimeout(timer.current); };
  }, []);

  const hover = (id: string | null) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => { if (id) openedByHover.current = Date.now(); setOpen(id); }, id ? (open ? 70 : 130) : 260);
  };
  const toggle = (id: string) => {
    clearTimeout(timer.current);
    // A click that lands just after the hover preview opened should keep it open, not close it.
    setOpen((cur) => (cur === id && Date.now() - openedByHover.current > 500 ? null : id));
  };
  const close = () => { clearTimeout(timer.current); setOpen(null); setMobile(false); };

  return (
    <header ref={root} className="sticky top-[-38px] z-50 font-menu" onBlur={(e) => { if (e.relatedTarget && !root.current?.contains(e.relatedTarget as Node)) setOpen(null); }}>
      <div aria-hidden="true" className={`pointer-events-none fixed inset-0 -z-10 hidden bg-navy-deep/35 transition-opacity duration-500 nav:block ${open ? "opacity-100" : "opacity-0"}`} />

      <div className="on-dark h-[38px] bg-navy-deep text-[0.875rem] font-medium text-white">
        <div className="wrap flex h-full items-center justify-between gap-4">
          <p className="flex items-center whitespace-nowrap">
            A Zoiko Group company
            <span className="hidden items-center sm:flex">{divider}<MapPin size={15} aria-hidden="true" className="mr-1.5 fill-[#4fc08d] text-navy-deep" />India</span>
          </p>
          <nav aria-label="Utility" className="flex h-full items-center">
            <Link href="/careers/" className="flex h-full items-center transition-colors hover:text-saffron-light">Careers</Link>
            {divider}
            <Link href="/contact/" className="flex h-full items-center transition-colors hover:text-saffron-light">Contact</Link>
            <span className="hidden items-center md:flex">{divider}English (India)</span>
          </nav>
        </div>
      </div>

      <div data-bar className="relative border-b border-line bg-white">
        <div className="wrap flex h-[72px] items-center justify-between gap-2 nav:h-20">
          <Link href="/" aria-label="Zoiko Enterprises home" className="shrink-0 py-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/zoiko-enterprises-logo.webp" alt="Zoiko Enterprises" width={1006} height={354} fetchPriority="high" className="h-auto w-[104px] min-[360px]:w-[118px] sm:w-[138px] xl:w-[156px]" />
          </Link>

          <nav aria-label="Main" className="hidden h-full nav:block" onPointerLeave={hover(null)}>
            <ul className="flex h-full items-center">
              {mainNav.map((item) => {
                const active = same(pathname, item.href);
                const isOpen = open === item.id;
                return (
                  <li key={item.id} className="flex h-full items-center" onPointerEnter={hover(item.id)}>
                    <Link href={item.href} aria-current={active ? "page" : undefined} onClick={close}
                      className={`flex h-11 items-center pl-2 text-[0.9375rem] font-semibold xl:text-[1rem] transition-colors duration-300 xl:pl-3.5 ${active || isOpen ? "text-emerald" : "hover:text-emerald"}`}>
                      {item.label}
                    </Link>
                    <button id={`toggle-${item.id}`} type="button" aria-expanded={isOpen} aria-controls={`panel-${item.id}`} aria-label={`${item.label} menu`}
                      onClick={() => toggle(item.id)} className={`grid h-11 w-7 place-items-center transition-colors duration-300 ${isOpen ? "text-emerald" : ""}`}>
                      <ChevronDown size={16} strokeWidth={2.5} aria-hidden="true" className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    <MenuPanel item={item} open={isOpen} swap={swap} onNavigate={close} />
                  </li>
                );
              })}
            </ul>
            <span aria-hidden="true" style={{ left: marker.left, width: marker.width, transitionProperty: swap ? "left, width, scale" : "scale" }}
              className={`pointer-events-none absolute -bottom-px h-[5px] bg-saffron duration-500 ease-swift [clip-path:polygon(5px_0,100%_0,calc(100%-5px)_100%,0_100%)] ${open ? "scale-x-100" : "scale-x-0"}`} />
          </nav>

          <div className="flex items-center gap-2">
            <Link href={partnerHref} onClick={close} className="btn btn-primary !min-h-11 !rounded-[10px] whitespace-nowrap !px-3.5 !py-2 text-[0.875rem] sm:text-[0.9375rem] xl:!px-5">
              <span className="sm:hidden">Partner</span><span className="hidden sm:inline">Partner With Us</span>
            </Link>
            <button id="menu-button" type="button" aria-expanded={mobile} aria-controls="mobile-menu" onClick={() => setMobile(!mobile)}
              className="flex h-11 items-center gap-1.5 rounded-[10px] px-2 text-[0.9375rem] font-semibold nav:hidden">
              {mobile ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}Menu
            </button>
          </div>
        </div>

        <div id="mobile-menu" hidden={!mobile} className="absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain border-b border-line bg-white shadow-[0_24px_40px_-24px_rgb(8_49_73/0.35)] nav:!hidden">
          <nav aria-label="Main menu" className="wrap py-3">
            {mainNav.map((item) => (
              <details key={item.id} name="mobile-nav" className="border-b border-line">
                <summary className="flex min-h-[54px] items-center justify-between text-lg font-semibold">
                  {item.label}<ChevronDown size={20} aria-hidden="true" className="disclosure-icon" />
                </summary>
                <div className="pb-5">
                  <Link href={item.href} onClick={close} className="flex min-h-11 items-center gap-2 font-semibold text-emerald">View Section Overview<span className="sr-only">: {item.label}</span><ArrowRight size={17} aria-hidden="true" /></Link>
                  {item.groups.map((g) => (
                    <div key={g.heading} className="mt-3">
                      <p className="text-[0.9375rem] font-semibold text-emerald">{g.heading}</p>
                      <ul>
                        {g.links.map((l) => (
                          <li key={l.label}><Link href={l.href} onClick={close} className="flex min-h-11 items-center justify-between gap-3 font-medium">{l.label}{l.status && <PlannedPill>{l.status}</PlannedPill>}</Link></li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </details>
            ))}
            <div className="grid grid-cols-2 gap-3 py-5">
              <Link href="/careers/" onClick={close} className="btn btn-outline">Careers</Link>
              <Link href="/contact/" onClick={close} className="btn btn-outline">Contact</Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}

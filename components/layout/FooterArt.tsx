import type { CSSProperties, ReactNode } from "react";

/** Small drawings used only by the footer. All are decorative. */

const flags: Record<string, ReactNode> = {
  US: <><path fill="#fff" d="M0 0h30v20H0z" /><path stroke="#b22234" strokeWidth="1.54" d="M0 .77h30M0 3.85h30M0 6.92h30M0 10h30M0 13.08h30M0 16.15h30M0 19.23h30" /><path fill="#3c3b6e" d="M0 0h13v10.8H0z" /><path stroke="#fff" strokeWidth="1.1" strokeLinecap="round" strokeDasharray="0 2.6" d="M1.6 2h10M2.9 4.2h8M1.6 6.4h10M2.9 8.6h8" /></>,
  GB: <><path fill="#012169" d="M0 0h30v20H0z" /><path stroke="#fff" strokeWidth="4" d="m0 0 30 20M30 0 0 20" /><path stroke="#c8102e" strokeWidth="1.6" d="m0 0 30 20M30 0 0 20" /><path stroke="#fff" strokeWidth="6.6" d="M15 0v20M0 10h30" /><path stroke="#c8102e" strokeWidth="4" d="M15 0v20M0 10h30" /></>,
  ZA: <><path fill="#e03c31" d="M0 0h30v10H0z" /><path fill="#001489" d="M0 10h30v10H0z" /><path stroke="#fff" strokeWidth="6.6" fill="none" d="m0 0 13 10L0 20M13 10h17" /><path fill="#000" d="M0 2.5 10 10 0 17.5z" /><path stroke="#ffb81c" strokeWidth="6" fill="none" d="m-1 1 11.5 9L-1 19" /><path fill="#000" d="M0 4.6 7 10l-7 5.4z" /><path stroke="#007749" strokeWidth="4" fill="none" d="m-1-.8 14 10.8L-1 20.8M12 10h18" /></>,
  IN: <><path fill="#ff9933" d="M0 0h30v6.67H0z" /><path fill="#fff" d="M0 6.67h30v6.67H0z" /><path fill="#138808" d="M0 13.33h30V20H0z" /><circle cx="15" cy="10" r="2.5" fill="none" stroke="#000080" strokeWidth=".7" /><path stroke="#000080" strokeWidth=".35" d="M15 7.5v5M12.5 10h5M13.2 8.2l3.6 3.6M16.8 8.2l-3.6 3.6" /></>,
};

export function Flag({ code }: { code: string }) {
  return <svg viewBox="0 0 30 20" width="24" height="16" aria-hidden="true" className="shrink-0 overflow-hidden rounded-[3px]">{flags[code]}</svg>;
}

export function Tower() {
  return (
    <svg viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="footer-tower shrink-0">
      <path d="M2 37h36M13 37V11l7-5 7 5v26M20 6V2.5M13 19H5.5v18M27 19h7.5v18M18 37v-5h4v5" />
      <path className="footer-windows" d="M17.5 14v2M22.5 14v2M17.5 20v2M22.5 20v2M17.5 26v2M22.5 26v2M9.2 24v2M9.2 30v2M30.8 24v2M30.8 30v2" />
    </svg>
  );
}

const icons: Record<string, { bg: string; art: ReactNode }> = {
  LinkedIn: { bg: "#0a66c2", art: <path fill="#fff" d="M4 9h4v11H4zM6 3.7a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4M10 9h3.8v1.6c.7-1.1 1.9-1.9 3.6-1.9 3 0 4.1 1.9 4.1 5V20h-4v-5.6c0-1.5-.5-2.4-1.7-2.4-1.3 0-1.9 1-1.9 2.4V20H10z" /> },
  Instagram: { bg: "linear-gradient(45deg,#feda75,#fa7e1e 25%,#d62976 50%,#962fbf 75%,#4f5bd5)", art: <><g fill="none" stroke="#fff" strokeWidth="2"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /></g><circle cx="16.8" cy="7.2" r="1.2" fill="#fff" /></> },
  Facebook: { bg: "#0866ff", art: <path fill="#fff" d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /> },
  YouTube: { bg: "#e60000", art: <><rect x="2" y="5" width="20" height="14" rx="4" fill="#fff" /><path fill="#e60000" d="m10 8.8 5.5 3.2-5.5 3.2z" /></> },
  X: { bg: "#000", art: <path fill="#fff" transform="translate(2.5 2.5) scale(.8)" d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" /> },
};

export function SocialIcon({ name }: { name: string }) {
  const { bg, art } = icons[name];
  return <span className="grid size-9 place-items-center rounded-[9px] ring-1 ring-white/20" style={{ background: bg }}><svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">{art}</svg></span>;
}

const layer = (n: number) => ({ "--c": n }) as CSSProperties;

export function CornerSwoosh() {
  return (
    <svg viewBox="0 0 680 200" aria-hidden="true" data-reveal="sweep" className="footer-swoosh absolute -z-10 top-0 left-0 h-[86px] w-auto sm:h-[120px] lg:h-full">
      <path className="curve" style={layer(0)} fill="#0d7e56" fillOpacity=".35" d="M0 200C70 110 250 40 680 0H0z" />
      <path className="curve" style={layer(1)} fill="#0d8a5e" d="M0 0h620C430 8 200 20 90 95 40 130 12 170 0 198z" />
      <path className="curve" style={layer(2)} fill="#e59a28" d="M0 78C60 20 150 6 215 0h175C220 14 70 40 0 148z" />
      <clipPath id="CornerSwoosh-shape"><path d="M0 0h620C430 8 200 20 90 95 40 130 12 170 0 198z M0 78C60 20 150 6 215 0h175C220 14 70 40 0 148z" /></clipPath>
      <linearGradient id="CornerSwoosh-light"><stop stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".5" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      <g clipPath="url(#CornerSwoosh-shape)"><svg width="680" height="200" overflow="visible"><g className="curve-light" style={{ transformBox: "view-box" }}><rect width="190" height="200" fill="url(#CornerSwoosh-light)" /></g></svg></g>
    </svg>
  );
}

export function BaseWave() {
  return (
    <svg viewBox="0 0 1424 76" preserveAspectRatio="none" aria-hidden="true" data-reveal="sweep" className="footer-wave block h-[44px] w-full sm:h-[76px]">
      <path className="curve" style={layer(0)} fill="#0d8a5e" d="M0 48C200-10 420 0 560 12 800 38 1000 70 1424 0v35C1000 90 700 75 540 52 360 28 160 30 0 68z" />
      <path className="curve" style={layer(1)} fill="#e59a28" d="M300 6c200 4 400 44 600 46 200 0 400-32 524-52-174 45-374 72-544 72C650 70 500 14 300 6z" />
      <clipPath id="BaseWave-shape"><path d="M0 48C200-10 420 0 560 12 800 38 1000 70 1424 0v35C1000 90 700 75 540 52 360 28 160 30 0 68z M300 6c200 4 400 44 600 46 200 0 400-32 524-52-174 45-374 72-544 72C650 70 500 14 300 6z" /></clipPath>
      <linearGradient id="BaseWave-light"><stop stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".5" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      <g clipPath="url(#BaseWave-shape)"><svg width="1424" height="76" overflow="visible"><g className="curve-light" style={{ transformBox: "view-box" }}><rect width="398" height="76" fill="url(#BaseWave-light)" /></g></svg></g>
    </svg>
  );
}

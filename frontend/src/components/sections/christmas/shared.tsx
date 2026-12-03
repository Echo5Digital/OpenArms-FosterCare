import type { CSSProperties } from "react";

/**
 * Donorbox page of the Christmas Giving 2026 campaign. Every Donate button on the page uses this, so the link only has
 * to be changed here.
 */
export const DONATE_URL = "https://donorbox.org/open-arms-christmas-giving-2026?preview=1792000984&save=success";

/** Start delay of one animated part, read by the scroll-in CSS (--d). */
export const after = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

/**
 * Mask around one heading line so it can slide up out of it; the extra bottom room keeps the descenders (g, y) from
 * being cut off.
 */
export const maskLine = "-mb-[.16em] block overflow-hidden pb-[.16em]";

// The page's fonts are loaded in christmas-giving-page.tsx, which sets these CSS variables on the page wrapper.
export const playfairFont = "font-[family-name:var(--font-playfair),Georgia,serif]";
export const cinzelFont = "font-[family-name:var(--font-cinzel),serif]";

/** Red Donate button: gradient with a soft gold-tinted edge that lifts a little on hover. Each use adds its own padding and text size. */
const redButtonBase =
  "inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-[rgba(255,190,160,.35)] bg-[linear-gradient(180deg,#d9232c_0%,#c8161f_45%,#8f0c12_100%)] font-semibold leading-[1.2] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.3),0_8px_20px_rgba(120,0,0,.45)] transition duration-200 hover:-translate-y-0.5 hover:brightness-[1.08]";
export const redButton = `${redButtonBase} px-[34px] py-3.5 text-lg`;
export const redButtonLarge = `${redButtonBase} px-6 py-[15px] text-[19px]`;
export const redButtonCta = `${redButtonBase} px-[39px] py-4 text-xl`;

/** Small arrow for text links; takes its colour from the text. */
export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function HeartIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="#fff"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-5 flex-none"
    >
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 0 0 0-7.8z" />
    </svg>
  );
}

"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import { after, cinzelFont, maskLine, playfairFont } from "./shared";
import { useScrollReveal } from "./use-scroll-reveal";
import styles from "./reveal.module.css";

// Thin gold line icons, drawn with the text colour of their wrapper.
const iconProps = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "size-12 flex-none max-[1180px]:size-10 max-[960px]:size-9.5",
} as const;

const GiftIcon = () => (
  <svg viewBox="0 0 48 48" strokeWidth="2.1" {...iconProps}>
    <rect x="6" y="18" width="36" height="9" rx="1.5" />
    <rect x="9" y="27" width="30" height="16" rx="1.5" />
    <path d="M24 18v25" />
    <path d="M24 18c-3-6-12-9-12-3 0 3 6 3 12 3zM24 18c3-6 12-9 12-3 0 3-6 3-12 3z" />
  </svg>
);

const HeartIcon = () => (
  <svg viewBox="0 0 24 24" strokeWidth="1.05" {...iconProps}>
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 0 0 0-7.8z" />
  </svg>
);

const StarIcon = () => (
  <svg viewBox="0 0 24 24" strokeWidth="1.05" {...iconProps}>
    <path d="M12 2.8l2.8 5.9 6.5.8-4.8 4.5 1.2 6.4L12 17.2l-5.7 3.2 1.2-6.4-4.8-4.5 6.5-.8z" />
  </svg>
);

const FEATURES: { icon: ReactNode; lines: [string, string] }[] = [
  { icon: <GiftIcon />, lines: ["A special", "gift to open"] },
  { icon: <HeartIcon />, lines: ["A sense of", "belonging"] },
  { icon: <StarIcon />, lines: ["A reminder", "they are valued"] },
];

/**
 * Fourth section of the Christmas Giving page: "How your gift helps" on the dark green banner photo. On wide screens
 * the photo is the backdrop and the gift box fills the empty left column; on phones and tablets the photo sits above
 * the text and fades into the same green. Everything animates in as it scrolls into view, on every screen size.
 */
export function ChristmasImpact() {
  const rootRef = useRef<HTMLElement>(null);
  const animate = useScrollReveal(rootRef, null);

  return (
    <section ref={rootRef} className={`overflow-hidden bg-[#003920] ${animate ? styles.on : ""}`}>
      <div data-reveal="banner" className="relative">
        <div
          aria-hidden="true"
          data-bg
          className="absolute inset-0 overflow-hidden max-[960px]:relative max-[960px]:inset-auto max-[960px]:h-[min(76vw,420px)]"
        >
          <Image
            src="/Christmas Gift with Heartfelt Giving.png"
            alt="Kraft-paper gift box with a red bow and an Open Arms Foster Care tag, beside glowing Christmas lights"
            fill
            sizes="100vw"
            className="object-cover object-center max-[960px]:object-[3%_50%]"
          />
          {/* phones and tablets: the picture melts into the green under it */}
          <div className="absolute inset-x-0 bottom-0 hidden h-2/5 bg-gradient-to-b from-transparent to-[#003920] max-[960px]:block" />
        </div>

        <div className="relative mx-auto grid max-w-[1320px] grid-cols-[1fr_1.3fr] px-6 py-14 max-[960px]:grid-cols-1 max-[960px]:pb-12 max-[960px]:pt-2 max-[600px]:px-4">
          {/* the first column stays empty: the gift box of the picture is there */}
          <div className="col-start-2 max-[960px]:col-start-1">
            <p
              data-fx="up"
              style={after(0)}
              className={`${cinzelFont} mb-3 text-sm font-semibold uppercase leading-[1.4] tracking-[.24em] text-[#f3d58c] max-[600px]:text-xs`}
            >
              Your Impact
            </p>
            <h2
              className={`${playfairFont} mb-3.5 text-[clamp(30px,3.4vw,46px)] font-extrabold leading-[1.12] text-white`}
            >
              <span className={maskLine}>
                <span data-line style={after(0.12)} className="block">
                  How your gift helps
                </span>
              </span>
            </h2>
            <p
              data-fx="up"
              style={after(0.3)}
              className="max-w-[660px] text-[1.1rem] leading-[1.7] text-white/95 max-[600px]:text-base"
            >
              Your generosity helps provide Christmas gift boxes for children and young people in care, filled with
              age-appropriate gifts, a few special treats, and a personal message of encouragement.
            </p>

            <ul className="mt-8 flex max-[960px]:mt-7 max-[960px]:grid max-[960px]:grid-cols-3">
              {FEATURES.map((feature, i) => (
                <li
                  key={feature.lines[0]}
                  data-fx="up"
                  data-divider={i > 0 ? "" : undefined}
                  style={after(0.5 + i * 0.12)}
                  className={`relative flex items-center gap-5 py-1.5 max-[1180px]:gap-3.5 max-[960px]:flex-col max-[960px]:gap-2.5 max-[960px]:px-1 max-[960px]:text-center ${
                    i === 0
                      ? "pl-1 pr-8 max-[1180px]:pr-5"
                      : "pl-9 pr-8 before:absolute before:inset-y-0 before:left-0 before:w-px before:bg-white/30 before:content-[''] max-[1180px]:pl-6 max-[1180px]:pr-5"
                  }`}
                >
                  <span data-fx="pop" style={after(0.65 + i * 0.12)} className="flex size-10 flex-none items-center justify-center text-[#e0b552]">
                    {feature.icon}
                  </span>
                  <span className="text-[17px] font-semibold leading-[1.35] text-white max-[1180px]:text-[15px] max-[600px]:text-[13px]">
                    {feature.lines[0]}
                    <br />
                    {feature.lines[1]}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

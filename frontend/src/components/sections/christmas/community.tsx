"use client";

import { useRef, type CSSProperties } from "react";
import Image from "next/image";
import { cinzelFont, playfairFont } from "./shared";
import { useScrollReveal } from "./use-scroll-reveal";
import styles from "./community.module.css";

/** Start delay of one animated part, read by community.module.css. */
const after = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

// On phones the first photo runs the full width and the other two sit side by side under it.
const PHOTOS = [
  {
    src: "/Warm Foster Care Christmas Giving.jpeg",
    alt: "A volunteer in an Open Arms Foster Care shirt hands a wrapped Christmas gift to a smiling child",
    phoneSize: "92vw",
  },
  {
    src: "/Open Arms Christmas Gifts.jpeg",
    alt: "Wrapped Christmas gifts with Open Arms Foster Care tags in front of a lit tree",
    phoneSize: "46vw",
  },
  {
    src: "/Heartwarming Christmas Hug by the Tree.jpeg",
    alt: "A mother and her daughter in Santa hats share a happy hug beside the Christmas tree",
    phoneSize: "46vw",
  },
];

// each heading line sits in a mask so it can slide up out of it; the extra bottom room keeps the descenders (g, y)
// from being cut off
const headingLine = "-mb-[.16em] block overflow-hidden pb-[.16em]";

/**
 * Third section of the Christmas Giving page, on white: "A community that gives back" with a short intro on the left
 * and three Christmas photos on the right (on phones, the text first, then the photos). Everything animates in as it
 * scrolls into view, on every screen size.
 */
export function ChristmasCommunity() {
  const rootRef = useRef<HTMLElement>(null);
  const animate = useScrollReveal(rootRef, null);

  return (
    <section
      ref={rootRef}
      className={`bg-white px-6 pb-16 pt-14 max-[600px]:px-4 max-[600px]:pb-12 max-[600px]:pt-10 ${
        animate ? styles.on : ""
      }`}
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-[380px_1fr] items-center gap-11 max-[1180px]:grid-cols-[300px_1fr] max-[1180px]:gap-8 max-[960px]:grid-cols-1 max-[960px]:gap-9">
        <div data-reveal="text">
          <p
            data-fx="up"
            style={after(0)}
            className={`${cinzelFont} mb-3 text-sm font-semibold uppercase leading-[1.4] tracking-[.24em] text-[#b8862b] max-[600px]:text-xs`}
          >
            Community in Action
          </p>
          <h2
            className={`${playfairFont} mb-3 text-[clamp(30px,3.3vw,44px)] font-extrabold leading-[1.14] text-[#0f4a2b]`}
          >
            <span className={headingLine}>
              <span data-line style={after(0.12)} className="block">
                A community
              </span>
            </span>{" "}
            <span className={headingLine}>
              <span data-line style={after(0.24)} className="block">
                that gives back
              </span>
            </span>
          </h2>
          <p data-fx="up" style={after(0.36)} className="text-base leading-[1.8] text-[#33403a] max-[600px]:text-[15px]">
            From dedicated volunteers to generous donors and local partners, our Open Arms community comes together each
            Christmas to bring joy, connection, and care to children and young people in foster care.
          </p>
          <div
            data-fx="draw"
            style={after(0.6)}
            className="mt-5 h-[3px] w-[66px] origin-left rounded-full bg-[linear-gradient(90deg,#c9952e,#ead9ad)]"
          />
        </div>

        <div className="grid grid-cols-3 gap-[18px] max-[600px]:grid-cols-2 max-[600px]:gap-3">
          {PHOTOS.map((photo, i) => (
            <div
              key={photo.src}
              data-reveal="photo"
              style={after(0.2 + i * 0.15)}
              className={`${styles.photo} rounded-2xl ${i === 0 ? "max-[600px]:col-span-2" : ""}`}
            >
              <div
                className={`${styles.frame} relative aspect-[59/50] overflow-hidden rounded-2xl ${
                  i === 0 ? "max-[600px]:aspect-[16/10]" : ""
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={`(max-width: 600px) ${photo.phoneSize}, (max-width: 960px) 30vw, (max-width: 1180px) 22vw, 300px`}
                  className={`${styles.img} object-cover`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

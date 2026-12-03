"use client";

import { useRef } from "react";
import { after, maskLine, playfairFont } from "./shared";
import { useScrollReveal } from "./use-scroll-reveal";
import styles from "./reveal.module.css";

const QUOTES = [
  {
    text: "It means so much to know there are people who care and want to make Christmas special for kids in foster care.",
    by: "Foster Parent",
  },
  {
    text: "The Christmas Giving campaign brings real joy. It reminds young people they are seen, valued, and not alone.",
    by: "Open Arms Supporter",
  },
];

/**
 * Fifth section of the Christmas Giving page: a slim sage-green band with the heading on the left and two quotes,
 * each behind a thin gold divider. On tablets the heading sits above two columns of quotes, on phones the quotes
 * stack. Everything animates in as it scrolls into view, on every screen size.
 */
export function ChristmasTestimonials() {
  const rootRef = useRef<HTMLElement>(null);
  const animate = useScrollReveal(rootRef, null);

  return (
    <section
      ref={rootRef}
      className={`bg-[#edeee4] px-6 py-11 max-[600px]:px-4 max-[600px]:py-10 ${animate ? styles.on : ""}`}
    >
      <div
        data-reveal="band"
        className="mx-auto grid max-w-[1320px] grid-cols-[0.86fr_1fr_0.94fr] items-center max-[960px]:grid-cols-2 max-[960px]:gap-y-8 max-[600px]:grid-cols-1 max-[600px]:gap-y-6"
      >
        <h2
          className={`${playfairFont} pl-[52px] text-[clamp(28px,2.7vw,38px)] font-extrabold leading-[1.13] text-[#0f4a2b] max-[1180px]:pl-6 max-[960px]:col-span-2 max-[960px]:pl-0 max-[600px]:col-span-1`}
        >
          <span className={maskLine}>
            <span data-line style={after(0.1)} className="block">
              Real support
            </span>
          </span>{" "}
          <span className={maskLine}>
            <span data-line style={after(0.2)} className="block">
              from our
            </span>
          </span>{" "}
          <span className={maskLine}>
            <span data-line style={after(0.3)} className="block">
              community
            </span>
          </span>
        </h2>

        {QUOTES.map((quote, i) => (
          <figure
            key={quote.by}
            data-divider
            style={after(0.35 + i * 0.25)}
            className={`relative flex items-start gap-5 py-1 pl-[41px] pr-3 before:absolute before:inset-y-0 before:left-0 before:w-px before:bg-[rgba(201,149,46,.4)] before:content-[''] max-[960px]:gap-3 max-[960px]:pl-[30px] max-[960px]:pr-4 max-[600px]:px-0 ${
              i === 0
                ? "max-[960px]:pl-0 max-[960px]:before:hidden"
                : "max-[600px]:pt-6 max-[600px]:before:inset-x-0 max-[600px]:before:bottom-auto max-[600px]:before:h-px max-[600px]:before:w-auto"
            }`}
          >
            <span
              aria-hidden="true"
              data-fx="pop"
              style={after(0.55 + i * 0.25)}
              className={`${playfairFont} flex-none origin-left text-[60px] font-bold leading-none text-[#c9952e] max-[960px]:text-[48px]`}
            >
              “
            </span>
            {/* fixed text width, so the lines break where the design breaks them */}
            <div className="max-w-[340px] max-[960px]:max-w-none">
              <blockquote
                data-fx="up"
                style={after(0.5 + i * 0.25)}
                className="text-[17px] leading-[1.62] text-[#33403a] max-[600px]:text-base"
              >
                “{quote.text}”
              </blockquote>
              <figcaption
                data-fx="up"
                style={after(0.65 + i * 0.25)}
                className="mt-3.5 text-[14.5px] font-semibold text-[#1d2a22]"
              >
                — {quote.by}
              </figcaption>
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
}

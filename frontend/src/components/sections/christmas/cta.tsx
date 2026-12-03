"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowIcon, DONATE_URL, HeartIcon, after, maskLine, playfairFont, redButtonCta } from "./shared";
import { useScrollReveal } from "./use-scroll-reveal";
import styles from "./reveal.module.css";

/**
 * Last section of the Christmas Giving page: a closing call to action on the gifts-and-lantern photo. On wide screens
 * the photo is the backdrop (its dark green middle holds the text, the gifts and the lantern frame the sides); on
 * phones and tablets it is a strip above the centred text and fades into the same green. Everything animates in as it
 * scrolls into view, on every screen size.
 */
export function ChristmasCta() {
  const rootRef = useRef<HTMLElement>(null);
  const animate = useScrollReveal(rootRef, null);

  return (
    <section ref={rootRef} className={`overflow-hidden bg-[#004323] ${animate ? styles.on : ""}`}>
      <div data-reveal="cta" className="relative">
        {/* wide screens: the whole photo is the backdrop */}
        <div aria-hidden="true" data-bg className="absolute inset-0 overflow-hidden max-[900px]:hidden">
          <Image
            src="/Festive Christmas Lantern and Gifts.png"
            alt="Gold-wrapped gifts with red ribbons and a glowing lantern, framed by pine branches, red berries and Christmas lights"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        {/* phones and tablets: the gifts on the left and the lantern on the right, each fading into the plain green
            behind the centred text (a sliver of the same photo, sized by its height, so the sizes hint is its width) */}
        <div aria-hidden="true" data-bg className="absolute inset-0 overflow-hidden min-[901px]:hidden">
          <div className="absolute inset-y-0 left-0 w-1/2 [-webkit-mask-image:linear-gradient(to_right,#000_55%,transparent)] [mask-image:linear-gradient(to_right,#000_55%,transparent)]">
            <Image
              src="/Festive Christmas Lantern and Gifts.png"
              alt="Gold-wrapped gifts with red ribbons, a red ornament and pine branches"
              fill
              sizes="960px"
              className="object-cover object-left"
            />
          </div>
          <div className="absolute inset-y-0 right-0 w-1/2 [-webkit-mask-image:linear-gradient(to_left,#000_55%,transparent)] [mask-image:linear-gradient(to_left,#000_55%,transparent)]">
            <Image
              src="/Festive Christmas Lantern and Gifts.png"
              alt="Glowing gold lantern with a lit candle, pine branches and red berries"
              fill
              sizes="960px"
              className="object-cover object-right"
            />
          </div>
          {/* darker behind the text, lighter towards the edges, so the text stays easy to read and the gifts and lantern still show */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,45,24,.85)_0%,rgba(0,45,24,.6)_55%,rgba(0,45,24,.15)_100%)]" />
        </div>

        <div className="relative mx-auto flex max-w-[1140px] items-center justify-center gap-[50px] px-6 py-16 max-[900px]:flex-col max-[900px]:gap-6 max-[900px]:px-4 max-[900px]:py-14">
          <div className="text-center">
            <h2
              className={`${playfairFont} mb-2 text-[clamp(30px,3.4vw,46px)] font-extrabold leading-[1.15] text-white max-[900px]:[text-shadow:0_2px_4px_rgba(0,30,15,.6),0_3px_14px_rgba(0,30,15,.7)]`}
            >
              <span className={maskLine}>
                <span data-line style={after(0.1)} className="block">
                  Give hope. Share love. Donate today.
                </span>
              </span>
            </h2>
            <p data-fx="up" style={after(0.3)} className="text-[18.7px] leading-[1.45] text-white max-[900px]:[text-shadow:0_1px_3px_rgba(0,30,15,.7),0_2px_10px_rgba(0,30,15,.7)] max-[600px]:text-base">
              Help make Christmas brighter for children and young people in care.
            </p>
          </div>
          {/* the wrapper animates in, so the button keeps its own hover effect */}
          <div data-fx="up" style={after(0.5)} className="flex-none">
            <a href={DONATE_URL} target="_blank" rel="noopener" className={redButtonCta}>
              <HeartIcon />
              Donate Now
              <ArrowIcon className="size-5 flex-none" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

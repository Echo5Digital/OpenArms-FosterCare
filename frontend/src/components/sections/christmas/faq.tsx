"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import { after, cinzelFont, maskLine, playfairFont } from "./shared";
import { christmasFaqs } from "./faqs";
import { useScrollReveal } from "./use-scroll-reveal";
import styles from "./reveal.module.css";

const TREE_ALT = {
  left: "Decorated Christmas tree with a gold star and red and gold gifts at its base",
  right: "Decorated Christmas tree with a gold star and wrapped gifts at its base",
};

/**
 * One half of the banner picture (a white banner with a decorated tree and gift pile at each end). Each half shows
 * only its own end, so the two trees can slide in separately from the page edges.
 */
function TreeHalf({ side }: { side: "left" | "right" }) {
  return (
    <div data-tree={side} className={`absolute bottom-0 w-1/2 overflow-hidden ${side === "left" ? "left-0" : "right-0"}`}>
      <Image
        src="/openarms-christmasfaq.jpeg"
        alt={TREE_ALT[side]}
        width={1500}
        height={500}
        sizes="100vw"
        className={`block h-auto w-[200%] max-w-none ${side === "right" ? "-ml-[100%]" : ""}`}
      />
    </div>
  );
}

/** Round toggle at the end of a question: gold-tinted plus, dark green minus once the answer is open. */
function Toggle({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative flex size-9 flex-none items-center justify-center rounded-full transition-colors duration-300 motion-reduce:transition-none ${
        open ? "bg-[#0f4a2b] text-white" : "bg-[#f6ecd9] text-[#0f4a2b]"
      }`}
    >
      <span className="absolute h-0.5 w-3.5 rounded-full bg-current" />
      <span
        className={`absolute h-3.5 w-0.5 rounded-full bg-current transition-transform duration-300 motion-reduce:transition-none ${
          open ? "scale-y-0" : ""
        }`}
      />
    </span>
  );
}

/**
 * Sixth section of the Christmas Giving page, on the white tree banner: a centred heading above the questions as an
 * accordion (one answer open at a time, all closed to start with). On wide screens the banner sits behind the content,
 * with a tree on each side of it; on phones and tablets it is a strip above the heading. Everything animates in as it
 * scrolls into view, on every screen size.
 */
export function ChristmasFaq() {
  const rootRef = useRef<HTMLElement>(null);
  const animate = useScrollReveal(rootRef, null);
  const [open, setOpen] = useState<number | null>(null);
  const baseId = useId();

  return (
    <section ref={rootRef} id="faq" className={`overflow-hidden bg-[#fdfdfd] ${animate ? styles.on : ""}`}>
      {/* as tall as the banner at least, so the trees are never cropped */}
      <div
        data-reveal="faq"
        className="relative flex min-h-[min(33.34vw,700px)] items-center max-[900px]:block max-[900px]:min-h-0"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto aspect-[3/1] w-full max-w-[2100px] max-[900px]:relative max-[900px]:bottom-auto"
        >
          <TreeHalf side="left" />
          <TreeHalf side="right" />
        </div>

        <div className="relative z-[1] mx-auto w-full max-w-[min(800px,52vw)] px-6 py-14 max-[900px]:max-w-[680px] max-[900px]:pt-6 max-[600px]:px-4 max-[600px]:pb-10">
          <div className="mb-9 text-center max-[600px]:mb-7">
            <p
              data-fx="up"
              style={after(0)}
              className={`${cinzelFont} mb-3 flex items-center justify-center gap-3 text-sm font-semibold uppercase leading-[1.4] tracking-[.24em] text-[#b8862b] before:h-px before:w-10 before:bg-[linear-gradient(90deg,transparent,#c9952e)] before:content-[''] after:h-px after:w-10 after:bg-[linear-gradient(90deg,#c9952e,transparent)] after:content-[''] max-[600px]:text-xs`}
            >
              Questions
            </p>
            <h2
              className={`${playfairFont} text-[clamp(30px,3.6vw,46px)] font-extrabold leading-[1.12] text-[#0f4a2b]`}
            >
              <span className={maskLine}>
                <span data-line style={after(0.12)} className="block">
                  Frequently Asked Questions
                </span>
              </span>
            </h2>
            <div
              data-fx="draw"
              style={after(0.4)}
              className="mx-auto mt-4 h-[3px] w-[66px] rounded-full bg-[linear-gradient(90deg,#c9952e,#ead9ad)]"
            />
          </div>

          <ul className="flex flex-col gap-3.5">
            {christmasFaqs.map((faq, i) => {
              const isOpen = open === i;
              const buttonId = `${baseId}-q${i}`;
              const panelId = `${baseId}-a${i}`;
              return (
                <li key={faq.question} data-fx="up" style={after(0.35 + i * 0.12)}>
                  <div
                    className={`relative rounded-[14px] border bg-white transition duration-300 before:absolute before:bottom-4 before:left-0 before:top-4 before:w-1 before:rounded-r-full before:bg-[#c8161f] before:transition-opacity before:duration-300 before:content-[''] motion-reduce:transition-none ${
                      isOpen
                        ? "border-[#d9b25f] shadow-[0_14px_30px_rgba(60,40,10,.14)] before:opacity-100"
                        : "border-[#eadfca] shadow-[0_6px_18px_rgba(60,40,10,.08)] before:opacity-0 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(60,40,10,.13)]"
                    }`}
                  >
                    <h3>
                      <button
                        type="button"
                        id={buttonId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpen(isOpen ? null : i)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-[14px] py-[14px] pl-6 pr-4 text-left text-[17px] font-semibold leading-[1.35] text-[#1d2a22] max-[600px]:py-3 max-[600px]:pl-4 max-[600px]:pr-3 max-[600px]:text-[15.5px]"
                      >
                        <span>{faq.question}</span>
                        <Toggle open={isOpen} />
                      </button>
                    </h3>
                    {/* the answer opens by growing its row from 0 to its full height */}
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      inert={!isOpen}
                      className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="mx-6 border-t border-[#f0e6d0] pb-5 pt-4 text-[15.5px] leading-[1.7] text-[#46524c] max-[600px]:mx-4">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

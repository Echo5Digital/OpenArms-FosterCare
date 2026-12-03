"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { HoverPrefetchLink as Link } from "@/components/ui/hover-prefetch-link";
import { ArrowIcon, DONATE_URL, cinzelFont, playfairFont } from "./shared";
import { useScrollReveal } from "./use-scroll-reveal";
import styles from "./intro.module.css";

// Where "Get involved" leads. The campaign HTML left a "#" to fill in; the site's contact page is used until a
// dedicated Get Involved page exists.
const GET_INVOLVED_HREF = "/contact-us";

const TOAST_TEXT = "Campaign link copied!";

const SHARE = {
  title: "Open Arms Christmas Giving 2026",
  text: "Help make Christmas brighter for children and young people in foster care.",
};

const ICON = {
  hands: { src: "/Festive Giving Icon Collection qqqqq.png", alt: "Gold hands holding a heart" },
  gift: { src: "/Festive Giving Icon Collection qq.png", alt: "Wrapped gift box with a red ribbon" },
  bells: { src: "/Festive Giving Icon Collection q.png", alt: "Golden Christmas bells with a red bow" },
  people: { src: "/Festive Giving Icon Collection qqqq.png", alt: "Gold figures of people gathered around a red heart" },
};

const cardLink =
  "group inline-flex cursor-pointer items-center gap-1.5 text-[14.5px] font-bold text-[#b3141c] hover:text-[#8f0c12]";
const cardLinkArrow = "size-4 transition-transform duration-200 group-hover:translate-x-[3px]";

/** Copies text with the clipboard API, or the old copy command where that is not available (e.g. a page not on https). */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return;
  } catch {
    // fall through to the old way
  }
  const input = document.createElement("input");
  input.value = text;
  document.body.appendChild(input);
  input.select();
  try {
    document.execCommand("copy");
  } catch {
    // nothing more to try
  }
  document.body.removeChild(input);
}

/**
 * Icon in a fixed-size frame. The PNGs have a lot of empty transparent space around the drawing, so the picture is
 * drawn at 190% of the frame and centred, which crops that space away.
 */
function Icon({
  icon,
  kind,
  className,
}: {
  icon: { src: string; alt: string };
  kind: "card" | "quote";
  className: string;
}) {
  return (
    // next to a heading that already says it, so screen readers skip it; the alt text is for search engines
    <span data-icon={kind} aria-hidden="true" className={`relative block flex-none overflow-hidden ${className}`}>
      <Image
        src={icon.src}
        alt={icon.alt}
        width={732}
        height={738}
        sizes="184px"
        className="absolute left-1/2 top-1/2 size-[190%] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain"
      />
    </span>
  );
}

function Card({
  icon,
  title,
  text,
  index,
  animate,
  children,
}: {
  icon: { src: string; alt: string };
  title: string;
  text: string;
  index: number;
  animate: boolean;
  children: ReactNode;
}) {
  return (
    <div
      data-reveal="up"
      // with the scroll animation on, the cards come in one after the other
      style={animate ? { transitionDelay: `${index * 0.12}s` } : undefined}
      className="flex items-start gap-4 rounded-[14px] border border-[#eadfca] bg-white px-[22px] py-6 shadow-[0_6px_18px_rgba(60,40,10,.08)] transition-[translate,box-shadow] duration-[250ms] hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(60,40,10,.14)] max-[600px]:gap-3.5 max-[600px]:px-[18px] max-[600px]:py-5"
    >
      <Icon icon={icon} kind="card" className="-mt-1 size-[84px] max-[600px]:size-[72px]" />
      <div>
        <h4
          className={`${playfairFont} mb-2 mt-0.5 text-[21px] font-bold leading-[1.25] text-[#1b1b1b] max-[600px]:text-[19px]`}
        >
          {title}
        </h4>
        <p className="mb-3 text-[14.5px] leading-[1.6] text-[#46524c]">{text}</p>
        {children}
      </div>
    </div>
  );
}

/**
 * Second section of the Christmas Giving page, on the soft festive photo: the campaign intro with a quote card, then
 * the "Three ways to take part" cards (donate, share, get involved). On phones and tablets the parts slide in as they
 * scroll into view.
 */
export function ChristmasIntro() {
  const rootRef = useRef<HTMLElement>(null);
  const animate = useScrollReveal(rootRef);
  const [toast, setToast] = useState(false);

  // the "link copied" message goes away by itself
  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(false), 2200);
    return () => window.clearTimeout(id);
  }, [toast]);

  async function share() {
    const url = window.location.href;
    if (typeof navigator.share === "function") {
      // the device's own share sheet; closing it without sharing is not an error worth showing
      await navigator.share({ ...SHARE, url }).catch(() => {});
      return;
    }
    await copyText(url);
    setToast(true);
  }

  return (
    <section
      ref={rootRef}
      id="oa-about"
      className={`relative overflow-hidden bg-[#faf6ee] px-6 pb-16 pt-14 max-[600px]:px-4 max-[600px]:pb-12 max-[600px]:pt-10 ${
        animate ? styles.on : ""
      }`}
    >
      <Image
        src="/openarmsfostercare-background.jpeg"
        alt="Soft golden Christmas background with wrapped gifts, gold ornaments and pine branches"
        aria-hidden="true"
        fill
        sizes="100vw"
        className="object-cover object-center max-[600px]:object-top"
      />

      <div className="relative z-[1] mx-auto max-w-[1100px]">
        <div className="mb-14 grid grid-cols-[1.15fr_1fr] items-center gap-12 max-[960px]:grid-cols-1 max-[960px]:gap-7 max-[600px]:mb-10">
          <div
            data-reveal="left"
            className="border-l-[3px] border-[#d0a24c] py-1 pl-[26px] max-[600px]:pl-[18px]"
          >
            <p
              className={`${cinzelFont} mb-1.5 text-sm font-semibold uppercase leading-[1.4] tracking-[.24em] text-[#b8862b] max-[600px]:text-xs`}
            >
              Open Arms Foster Care
            </p>
            <h2
              className={`${playfairFont} mb-3.5 text-[clamp(30px,3.4vw,42px)] font-extrabold leading-[1.12] text-[#1b1b1b] max-[600px]:text-[28px]`}
            >
              Christmas Giving 2026
            </h2>
            <p className="text-base leading-[1.65] text-[#33403a] max-[600px]:text-[15px]">
              This Christmas, join Open Arms in sharing hope, kindness, and the joy of giving. Our Christmas Giving 2026
              campaign brings friends, supporters, and community partners together in support of the people we serve.
            </p>
          </div>

          <div
            data-reveal="right"
            className="relative flex items-center gap-[22px] overflow-hidden rounded-[14px] border border-[#e6d3ad] bg-[linear-gradient(135deg,#f6ecd9_0%,#efe1c4_100%)] px-8 py-[26px] shadow-[0_10px_26px_rgba(120,90,30,.12)] after:absolute after:-right-[30px] after:-top-[30px] after:size-[120px] after:rounded-full after:bg-[radial-gradient(circle,rgba(200,22,31,.12),transparent_70%)] after:content-[''] max-[600px]:gap-3.5 max-[600px]:px-[18px] max-[600px]:py-5"
          >
            <Icon icon={ICON.hands} kind="quote" className="size-24 max-[600px]:size-[76px]" />
            <p
              className={`${playfairFont} text-[clamp(20px,2vw,25px)] font-semibold italic leading-[1.4] text-[#1f2a24] max-[600px]:text-[19px]`}
            >
              A season of kindness.
              <br />A community that cares.
            </p>
          </div>
        </div>

        <h3
          data-reveal="zoom"
          data-lines
          className={`${playfairFont} mb-8 flex items-center justify-center gap-[22px] text-center text-[clamp(26px,3vw,36px)] font-extrabold leading-[1.2] text-[#0f4a2b] before:h-0.5 before:w-[90px] before:flex-none before:bg-[linear-gradient(90deg,transparent,#d0a24c)] before:content-[''] after:h-0.5 after:w-[90px] after:flex-none after:bg-[linear-gradient(90deg,#d0a24c,transparent)] after:content-[''] max-[600px]:mb-[22px] max-[600px]:gap-3 max-[600px]:text-[25px] max-[600px]:before:w-[34px] max-[600px]:after:w-[34px]`}
        >
          Three ways to take part
        </h3>

        <div className="grid grid-cols-3 gap-[22px] max-[960px]:mx-auto max-[960px]:max-w-[600px] max-[960px]:grid-cols-1">
          <Card
            index={0}
            animate={animate}
            icon={ICON.gift}
            title="Make a gift"
            text="Give a donation that feels right for you and help provide Christmas gift boxes and support."
          >
            <a href={DONATE_URL} target="_blank" rel="noopener" className={cardLink}>
              Donate now <ArrowIcon className={cardLinkArrow} />
            </a>
          </Card>
          <Card
            index={1}
            animate={animate}
            icon={ICON.bells}
            title="Share the campaign"
            text="Send the campaign link to friends, family, or coworkers who would love to be part of this."
          >
            <button type="button" onClick={share} className={cardLink}>
              Share today <ArrowIcon className={cardLinkArrow} />
            </button>
          </Card>
          <Card
            index={2}
            animate={animate}
            icon={ICON.people}
            title="Bring people together"
            text="Invite your workplace, church, family, or community group to join you in supporting the campaign."
          >
            <Link href={GET_INVOLVED_HREF} className={cardLink}>
              Get involved <ArrowIcon className={cardLinkArrow} />
            </Link>
          </Card>
        </div>
      </div>

      {/* "link copied" message: the pill is for the eyes, the hidden line below is what screen readers announce */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed bottom-6 left-1/2 z-[9999] -translate-x-1/2 rounded-lg bg-[#0f4a2b] px-[18px] py-2.5 text-sm text-white transition-all duration-300 ${
          toast ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
        }`}
      >
        {TOAST_TEXT}
      </div>
      <p role="status" className="sr-only">
        {toast ? TOAST_TEXT : ""}
      </p>
    </section>
  );
}

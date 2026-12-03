"use client";

import { useState } from "react";
import { DONATE_URL, HeartIcon, playfairFont, redButtonLarge } from "./shared";

type Frequency = "o" | "m"; // Donorbox's own codes: one-time, monthly
type Choice = 10 | 50 | 100 | "other";

const PRESETS = [10, 50, 100] as const;
const FREQUENCIES: { value: Frequency; label: string }[] = [
  { value: "o", label: "One-time" },
  { value: "m", label: "Monthly" },
];

/** The Donorbox link with the chosen amount and frequency filled in (no amount when "Other" is still empty). */
function donateHref(amount: number, frequency: Frequency) {
  const url = new URL(DONATE_URL);
  if (amount >= 1) url.searchParams.set("amount", String(amount));
  url.searchParams.set("default_interval", frequency);
  return url.toString();
}

const frequencyButton =
  "cursor-pointer px-[26px] py-[9px] text-sm font-medium leading-[1.3] transition-colors duration-200 max-[600px]:flex-[1_1_50%] max-[600px]:px-2.5 max-[600px]:py-[11px]";

const amountBox =
  "flex h-[50px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-2 leading-none transition duration-200 max-[600px]:h-12";
const amountOff = "border-[#cfd3cf] bg-white text-[#1d2a22] hover:border-[#1d5c36]";
const amountOn = "border-[#1d5c36] bg-[#1d5c36] text-white shadow-[0_4px_10px_rgba(29,92,54,.35)]";

/**
 * White donation card that overlaps the bottom of the hero: the pitch on the left; frequency, amount, optional comment
 * and the Donate button on the right. Nothing is charged here, the button opens the Donorbox form with the amount and
 * frequency already chosen.
 */
export function DonationCard() {
  const [frequency, setFrequency] = useState<Frequency>("o");
  const [choice, setChoice] = useState<Choice>(50);
  const [other, setOther] = useState("");
  const [showComment, setShowComment] = useState(false);

  const amount = choice === "other" ? Math.round(Number(other)) : choice;

  return (
    <section className="relative z-[5] -mt-[120px] px-6 pb-[60px] max-[900px]:-mt-[90px] max-[900px]:px-5 max-[900px]:pb-[50px] max-[600px]:-mt-[70px] max-[600px]:px-3.5 max-[600px]:pb-10">
      <div className="mx-auto grid max-w-[1080px] grid-cols-[1fr_1.15fr] rounded-[18px] border-2 border-[#d9b25f] bg-[linear-gradient(180deg,#fffdf8_0%,#fdf9f1_100%)] px-10 py-[30px] shadow-[0_0_0_5px_rgba(217,178,95,.18),0_22px_50px_rgba(0,0,0,.4)] max-[900px]:max-w-[600px] max-[900px]:grid-cols-1 max-[900px]:px-7 max-[600px]:rounded-2xl max-[600px]:px-[18px] max-[600px]:pb-[22px] max-[600px]:pt-[26px]">
        <div className="flex flex-col justify-center border-r border-[#e3d6bb] pr-10 max-[900px]:items-center max-[900px]:border-b max-[900px]:border-r-0 max-[900px]:pb-6 max-[900px]:pr-0 max-[900px]:text-center max-[600px]:pb-5">
          <svg
            viewBox="0 0 48 48"
            fill="none"
            stroke="#c9952e"
            strokeWidth="2.4"
            strokeLinejoin="round"
            strokeLinecap="round"
            aria-hidden="true"
            className="mb-2.5 block size-11 max-[600px]:size-[38px]"
          >
            <rect x="6" y="18" width="36" height="9" rx="1.5" />
            <rect x="9" y="27" width="30" height="16" rx="1.5" />
            <path d="M24 18v25" />
            <path d="M24 18c-3-6-12-9-12-3 0 3 6 3 12 3zM24 18c3-6 12-9 12-3 0 3-6 3-12 3z" />
          </svg>
          <h2
            className={`${playfairFont} mb-3.5 text-[length:clamp(28px,3vw,38px)] font-extrabold leading-[1.12] text-[#1b1b1b] max-[600px]:mb-2.5 max-[600px]:text-[26px]`}
          >
            Give a Christmas Gift
            <br />
            of Hope
          </h2>
          <p className="text-base leading-[1.6] text-[#33403a] max-[600px]:text-[15px]">
            Your donation helps us provide Christmas gift boxes and meaningful support for children and young people in
            foster care.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center pl-10 max-[900px]:pl-0 max-[900px]:pt-6 max-[600px]:pt-5">
          <div
            role="group"
            aria-label="Donation frequency"
            className="mb-[18px] inline-flex overflow-hidden rounded-lg border border-[#cfd8d0] bg-white max-[600px]:mb-4 max-[600px]:flex max-[600px]:w-full"
          >
            {FREQUENCIES.map((f) => (
              <button
                key={f.value}
                type="button"
                aria-pressed={frequency === f.value}
                onClick={() => setFrequency(f.value)}
                className={`${frequencyButton} ${frequency === f.value ? "bg-[#1d5c36] text-white" : "bg-white text-[#1d2a22]"}`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div
            role="group"
            aria-label="Donation amount"
            className="mb-3.5 grid w-full grid-cols-[1fr_1fr_1fr_1.5fr] gap-3 max-[600px]:mb-3 max-[600px]:grid-cols-3 max-[600px]:gap-2.5"
          >
            {PRESETS.map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={choice === p}
                onClick={() => {
                  setChoice(p);
                  setOther("");
                }}
                className={`${amountBox} text-[17px] font-semibold max-[600px]:text-base ${choice === p ? amountOn : amountOff}`}
              >
                ${p}
              </button>
            ))}
            <label
              className={`${amountBox} text-sm font-medium max-[600px]:col-span-full ${choice === "other" ? amountOn : amountOff}`}
            >
              <span aria-hidden="true">$</span>
              <input
                type="number"
                min={1}
                step={1}
                inputMode="numeric"
                value={other}
                placeholder="Other Amount"
                aria-label="Other amount"
                onFocus={() => setChoice("other")}
                onChange={(e) => {
                  setOther(e.target.value);
                  setChoice("other");
                }}
                // no spinner arrows: they take room from the placeholder and the box is narrow beside the presets
                className={`w-full min-w-0 appearance-none bg-transparent p-0 text-base font-semibold leading-[1.2] text-inherit outline-none [-moz-appearance:textfield] placeholder:text-sm placeholder:font-medium [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none ${
                  choice === "other" ? "placeholder:text-[#e8f1eb]" : "placeholder:text-[#1d2a22]"
                }`}
              />
            </label>
          </div>

          <label className="mb-1.5 flex cursor-pointer select-none items-center gap-2 self-start text-[13px] text-[#3c4842] max-[600px]:mb-1 max-[600px]:mt-0.5">
            <input
              type="checkbox"
              checked={showComment}
              onChange={(e) => setShowComment(e.target.checked)}
              className="m-0 size-[15px] flex-none cursor-pointer accent-[#1d5c36]"
            />
            Write us a comment (optional)
          </label>
          <div className={showComment ? "mb-1 mt-1.5 w-full" : "hidden"}>
            <textarea
              placeholder="Your message to Open Arms…"
              aria-label="Your message to Open Arms"
              className="m-0 min-h-[70px] w-full resize-y rounded-lg border border-[#cfd3cf] bg-white px-3 py-2.5 text-sm text-[#1d2a22]"
            />
          </div>

          <a
            href={donateHref(amount, frequency)}
            target="_blank"
            rel="noopener"
            className={`${redButtonLarge} mt-3.5 w-[78%] max-[600px]:mt-3 max-[600px]:w-full max-[600px]:px-[18px] max-[600px]:text-[17px]`}
          >
            <HeartIcon />
            Donate Now
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="size-5 flex-none"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <p className="mt-2.5 flex items-center justify-center gap-1.5 text-xs text-[#5b655f]">
            <svg viewBox="0 0 24 24" fill="#c9952e" aria-hidden="true" className="size-3">
              <path d="M6 10V8a6 6 0 1 1 12 0v2h1a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1h1zm2 0h8V8a4 4 0 1 0-8 0v2z" />
            </svg>
            Secure, online donation
          </p>
        </div>
      </div>
    </section>
  );
}

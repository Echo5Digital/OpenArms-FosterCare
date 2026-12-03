"use client";

import { useRef, useState } from "react";
import { DONATE_URL, HeartIcon, cinzelFont, playfairFont, redButton } from "./shared";

/**
 * Top of the Christmas Giving page: kicker, heading, intro and the Donate / Watch buttons on the left, the campaign
 * video on the right. It sits on the festive banner set up by the page, whose logo fills the empty left column (the
 * spacer) on wide screens and the top strip (the extra top padding) on tablets and phones.
 */
export function ChristmasHero() {
  const boxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  function play() {
    videoRef.current?.play().catch(() => {});
  }

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) play();
    else video.pause();
  }

  // the "Watch the Campaign Video" button: bring the video into view and start it (the visitor asked for it)
  function startVideo() {
    boxRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    play();
  }

  return (
    <section className="relative px-6 pb-[150px] pt-[34px] lg:pt-[6.625rem] max-[900px]:pb-[120px] max-[900px]:pt-[calc(40vw_+_14px)] max-[600px]:px-[18px] max-[600px]:pb-[100px] max-[600px]:pt-[calc(40vw_+_10px)]">
      <div className="relative z-[2] mx-auto grid max-w-[1280px] grid-cols-[270px_1fr_430px] items-center gap-[34px] max-[1280px]:grid-cols-[250px_1fr_380px] max-[1160px]:grid-cols-[200px_1fr_340px] max-[1160px]:gap-6 max-[900px]:max-w-[600px] max-[900px]:grid-cols-1 max-[900px]:gap-[30px] max-[600px]:gap-6">
        {/* The festive logo. It used to be painted into the banner, which tied it to the banner's crop and dragged it
            over the donation card on tall or wide screens; as its own element it stays put in this column. Hidden up
            to 900px, where the portrait banner still carries its own logo. */}
        <div className="min-h-2.5 max-[900px]:hidden">
          <img
            src="/christmas-logo.png"
            alt="Open Arms Foster Care"
            width={640}
            height={640}
            className="block w-full max-w-[270px] max-[1160px]:max-w-[210px]"
          />
        </div>

        <div className="text-left text-white max-[900px]:text-center">
          <p
            className={`${cinzelFont} mb-2.5 flex items-center gap-3 text-[15px] font-semibold uppercase leading-[1.4] tracking-[.28em] text-[#f3d58c] [text-shadow:0_1px_6px_rgba(0,0,0,.7)] before:h-px before:w-[34px] before:flex-none before:bg-[linear-gradient(90deg,transparent,#f3d58c)] before:content-[''] after:h-px after:w-[34px] after:flex-none after:bg-[linear-gradient(90deg,#f3d58c,transparent)] after:content-[''] max-[900px]:justify-center max-[600px]:gap-2 max-[600px]:text-xs max-[600px]:tracking-[.22em] max-[600px]:before:w-5 max-[600px]:after:w-5`}
          >
            Christmas Giving 2026
          </p>
          <h1
            className={`${playfairFont} mb-3 text-[length:clamp(34px,3.9vw,52px)] font-extrabold leading-[1.08] text-white [text-shadow:0_2px_4px_rgba(0,0,0,.5),0_4px_18px_rgba(0,0,0,.6)] max-[900px]:text-[42px] max-[600px]:mb-2.5 max-[600px]:text-[32px] max-[600px]:leading-[1.12]`}
          >
            Help Make
            <br />
            Christmas Brighter
          </h1>
          <p
            className={`${playfairFont} mb-3.5 text-[length:clamp(20px,2.1vw,27px)] font-bold italic leading-[1.3] text-white [text-shadow:0_2px_4px_rgba(0,0,0,.5),0_3px_14px_rgba(0,0,0,.6)] max-[600px]:mb-3`}
          >
            Share hope. Give with love.
          </p>
          <p className="mb-[26px] max-w-[520px] text-base leading-[1.6] text-white [text-shadow:0_1px_3px_rgba(0,0,0,.75),0_2px_10px_rgba(0,0,0,.6)] max-[900px]:mx-auto max-[600px]:mb-[22px] max-[600px]:max-w-[340px] max-[600px]:text-[15px]">
            This Christmas, bring joy, belonging, and hope to children and young people in foster care through the Open
            Arms Christmas Giving 2026 campaign.
          </p>
          <div className="flex flex-wrap items-center gap-[26px] max-[900px]:flex-col max-[900px]:gap-[18px]">
            <a
              href={DONATE_URL}
              target="_blank"
              rel="noopener"
              className={`${redButton} max-[600px]:w-full max-[600px]:max-w-[300px] max-[600px]:px-6 max-[600px]:text-[17px]`}
            >
              <HeartIcon />
              Donate Now
            </a>
            <button
              type="button"
              onClick={startVideo}
              className="inline-flex cursor-pointer items-center gap-2.5 text-[15px] font-medium text-white underline underline-offset-[3px] [text-shadow:0_1px_4px_rgba(0,0,0,.7)] max-[600px]:text-sm"
            >
              <span className="inline-flex size-[30px] flex-none items-center justify-center rounded-full border-2 border-white">
                <svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true" className="ml-0.5 size-3">
                  <path d="M6 4l15 8-15 8z" />
                </svg>
              </span>
              Watch the Campaign Video
            </button>
          </div>
        </div>

        <div>
          <div
            ref={boxRef}
            className="relative aspect-[16/11] overflow-hidden rounded-[14px] border-[3px] border-[rgba(243,213,140,.85)] bg-black shadow-[0_0_0_1px_rgba(0,0,0,.3),0_18px_40px_rgba(0,0,0,.5),0_0_30px_rgba(255,214,130,.25)] max-[900px]:mx-auto max-[900px]:w-full max-[600px]:aspect-[16/10] max-[600px]:rounded-xl max-[600px]:border-2"
          >
            {/* no autoplay and no browser control bar: it starts from the play or Watch button and a click on the video
                (or the pause button) pauses it */}
            <video
              ref={videoRef}
              preload="metadata"
              playsInline
              aria-label="Open Arms Christmas Giving 2026 campaign video"
              onClick={toggle}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)}
              className="m-0 block size-full cursor-pointer bg-black object-cover"
            >
              {/* #t=0.5 makes the browser show a frame of the video as its cover before it is played */}
              <source src="/Open%20holiday%20giving.mp4#t=0.5" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            {/* paused (or finished): the big play button in the middle */}
            <button
              type="button"
              onClick={play}
              aria-label="Play campaign video"
              inert={playing}
              className={`absolute left-1/2 top-[42%] z-[3] flex size-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-[3px] border-white bg-white/[.18] p-0 backdrop-blur-[3px] transition-[scale,background-color,opacity] duration-200 hover:scale-[1.08] hover:bg-white/30 max-[600px]:size-[60px] ${
                playing ? "pointer-events-none opacity-0" : ""
              }`}
            >
              <svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true" className="ml-[5px] size-7 max-[600px]:size-[22px]">
                <path d="M5 3l16 9-16 9z" />
              </svg>
            </button>
            {/* playing: a small pause button in the corner, the only control */}
            <button
              type="button"
              onClick={toggle}
              aria-label="Pause campaign video"
              inert={!playing}
              className={`absolute bottom-3.5 right-3.5 z-[3] flex size-11 cursor-pointer items-center justify-center rounded-full border-2 border-white/85 bg-black/40 p-0 backdrop-blur-[3px] transition-[scale,background-color,opacity] duration-200 hover:scale-[1.08] hover:bg-black/60 max-[600px]:bottom-2.5 max-[600px]:right-2.5 max-[600px]:size-10 ${
                playing ? "" : "pointer-events-none opacity-0"
              }`}
            >
              <svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true" className="size-5">
                <rect x="6" y="5" width="4" height="14" rx="1" />
                <rect x="14" y="5" width="4" height="14" rx="1" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

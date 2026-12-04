import Image from "next/image";
import { HoverPrefetchLink as Link } from "@/components/ui/hover-prefetch-link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

type Row = { label: string; foster: string; therapeutic: string };

const rows: Row[] = [
  {
    label: "What it looks like at home",
    foster:
      "You provide a stable home, help with school and daily routines, and give a child the care and consistency they need while in foster care.",
    therapeutic:
      "You provide that same day-to-day care and work with a treatment team to help the child build coping skills and work toward their individual goals.",
  },
  {
    label: "What support you receive",
    foster: "You receive training before placement and ongoing guidance as you care for the child.",
    therapeutic: "You receive additional training and guidance tailored to the child’s emotional or behavioral needs.",
  },
];

/**
 * "Foster Care vs. Therapeutic Foster Care": a light "Foster Care" card beside a dark "Therapeutic Foster Care"
 * card, each walking through the same two rows so the two are easy to compare, then a closing CTA banner below
 * both pointing at the foster-parent guide.
 */
export function FosterCareComparison() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1300px] px-5 sm:px-8">
        <Reveal noMobileAnimation>
          <SectionHeading
            title="Foster Care vs. Therapeutic Foster Care"
            align="center"
            className="mx-auto lg:max-w-3xl"
            titleClassName="font-sans text-[2rem] font-bold leading-tight tracking-tight text-pine sm:text-[2.5rem]"
          />
          <p className="mx-auto mt-4 max-w-2xl text-center text-[1.05rem] leading-relaxed text-ink/70">
            Both give children a safe, caring home. Therapeutic foster care adds specialized training and support for
            families caring for children with higher emotional or behavioral needs.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:gap-8">
          {/* Foster Care — light card */}
          <Reveal from="left" noMobileAnimation>
            <div className="relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-mint p-7 ring-1 ring-pine/10 sm:p-9">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full bg-leaf/20 blur-2xl"
              />
              <div className="relative flex items-center gap-5">
                <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-[1.5rem] bg-white shadow-sm ring-1 ring-pine/10 sm:h-36 sm:w-36">
                  <Image
                    src="/clmn_2.png"
                    alt=""
                    fill
                    sizes="(min-width: 640px) 9rem, 8rem"
                    className="object-contain object-bottom"
                  />
                </div>
                <h3 className="font-sans text-2xl font-bold tracking-tight text-pine">Foster Care</h3>
              </div>

              <div className="relative mt-7 flex grow flex-col divide-y divide-pine/10">
                {rows.map((row) => (
                  <div key={row.label} className="py-5 first:pt-0 last:pb-0">
                    <span className="font-sans text-xs font-bold uppercase tracking-[0.15em] text-leaf-deep">
                      {row.label}
                    </span>
                    <p className="mt-2 text-[0.98rem] leading-relaxed text-ink/75">{row.foster}</p>
                  </div>
                ))}
              </div>

              <Link
                href="/about-us"
                className="group/btn relative mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-pine px-5 py-2.5 font-sans text-sm font-semibold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-pine-deep focus-visible:outline-solid focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-pine"
              >
                Learn About Foster Care
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1"
                >
                  <path d="M4 12h15m0 0-6-6m6 6-6 6" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </Reveal>

          {/* Therapeutic Foster Care — dark card */}
          <Reveal from="right" noMobileAnimation>
            <div className="relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-gradient-to-br from-pine-deep via-pine to-[#1f4a36] p-7 shadow-[0_30px_60px_-28px_rgba(15,33,27,0.6)] sm:p-9">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full bg-leaf/15 blur-2xl"
              />
              <div className="relative flex items-center gap-5">
                <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-[1.5rem] bg-white/10 ring-1 ring-white/20 sm:h-36 sm:w-36">
                  <Image
                    src="/clmn_4.png"
                    alt=""
                    fill
                    sizes="(min-width: 640px) 9rem, 8rem"
                    className="object-contain object-bottom"
                  />
                </div>
                <h3 className="font-sans text-2xl font-bold tracking-tight text-white">Therapeutic Foster Care</h3>
              </div>

              <div className="relative mt-7 flex grow flex-col divide-y divide-white/10">
                {rows.map((row) => (
                  <div key={row.label} className="py-5 first:pt-0 last:pb-0">
                    <span className="font-sans text-xs font-bold uppercase tracking-[0.15em] text-leaf">
                      {row.label}
                    </span>
                    <p className="mt-2 text-[0.98rem] leading-relaxed text-white/80">{row.therapeutic}</p>
                  </div>
                ))}
              </div>

              <Link
                href="/therapeutic-foster-care-agency"
                className="group/btn relative mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-leaf px-5 py-2.5 font-sans text-sm font-semibold text-pine-deep transition-all duration-300 hover:-translate-y-0.5 hover:bg-[rgb(163,212,94)] focus-visible:outline-solid focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Learn About Therapeutic Foster Care
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1"
                >
                  <path d="M4 12h15m0 0-6-6m6 6-6 6" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </Reveal>
        </div>

        {/* closing CTA, below both cards */}
        <Reveal className="mt-10 sm:mt-14" noMobileAnimation>
          <div className="relative isolate overflow-hidden rounded-[2rem_2rem_2rem_5rem] bg-[linear-gradient(118deg,#0f211b_0%,#19352d_40%,#2b6634_76%,#6fa22f_100%)] px-7 py-9 shadow-[0_45px_90px_-40px_rgba(15,33,27,0.7)] ring-1 ring-white/10 sm:rounded-[2.5rem_2.5rem_2.5rem_7rem] sm:px-12 sm:py-10">
            <span aria-hidden className="absolute -right-16 -top-24 h-72 w-72 rounded-full border-[28px] border-white/[0.06]" />
            <span aria-hidden className="absolute -bottom-28 left-[8%] h-64 w-64 rounded-full bg-leaf/15 blur-3xl" />

            <div className="relative flex flex-col items-center gap-7 text-center lg:flex-row lg:justify-between lg:text-left">
              <p className="max-w-xl font-sans text-[1.15rem] font-medium leading-snug text-white sm:text-[1.3rem]">
                Interested in becoming a foster parent? Start with the steps to become a foster parent in Oklahoma.
              </p>
              <Link
                href="/how-to-become-a-foster-parent-in-oklahoma"
                className="group inline-flex h-14 shrink-0 items-center gap-3 rounded-full bg-white pl-7 pr-2.5 font-sans text-[0.95rem] font-bold text-pine-deep shadow-[0_18px_34px_-14px_rgba(0,0,0,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-leaf focus-visible:outline-solid focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                See How to Become a Foster Parent
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-pine-deep text-leaf transition-all duration-300 group-hover:translate-x-1 group-hover:text-white">
                  <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4">
                    <path d="M4 12h15m0 0-6-6m6 6-6 6" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

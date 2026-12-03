import { getImageProps } from "next/image";
import { Cinzel, Inter, Playfair_Display } from "next/font/google";
import { ChristmasHero } from "./christmas/hero";
import { DonationCard } from "./christmas/donation-card";
import { ChristmasIntro } from "./christmas/intro";
import { ChristmasCommunity } from "./christmas/community";
import { ChristmasImpact } from "./christmas/impact";
import { ChristmasTestimonials } from "./christmas/testimonials";
import { ChristmasFaq } from "./christmas/faq";
import { ChristmasCta } from "./christmas/cta";

// Fonts of this landing page only (Inter text, Playfair Display headings, Cinzel kicker). Declared here, not in the
// root layout, so they are only loaded on this page.
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const cinzel = Cinzel({ variable: "--font-cinzel", subsets: ["latin"], display: "swap" });
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

// Decorative frame only on desktop (the logo is a separate image now); the portrait banner still carries the logo.
const bannerAlt = "Christmas tree branches, lights, gifts and ornaments framing the page";

/**
 * Christmas Giving 2026 landing page. Sections are added here one at a time, in page order.
 */
export function ChristmasGivingPage() {
  // Festive banner: the wide one on desktop, the portrait one up to 900px wide. A <picture> so the browser downloads
  // only the one it needs; it is the first thing on screen, so it loads with high priority.
  const common = { alt: bannerAlt, sizes: "100vw" };
  const {
    props: { srcSet: portraitSrcSet },
  } = getImageProps({ ...common, src: "/Open Arms Christmas Glow.jpeg", width: 900, height: 1600 });
  // A copy of the wide banner with the logo painted out: the logo is drawn by the hero as its own element instead, so
  // it can be placed independently of however the banner happens to be cropped.
  const { props: wide } = getImageProps({
    ...common,
    src: "/christmas-banner-plain.jpeg",
    width: 1500,
    height: 844,
    loading: "eager",
    fetchPriority: "high",
  });

  return (
    <div
      className={`${inter.variable} ${cinzel.variable} ${playfair.variable} font-[family-name:var(--font-inter),system-ui,sans-serif] text-[#1d2a22]`}
    >
      {/* from lg up the banner runs up behind the floating site header (4.5rem tall), like the site's other heroes */}
      <div className="relative overflow-hidden bg-[#0c3b23] max-[900px]:bg-[#0b5c1f] lg:-mt-[4.5rem]">
        <picture>
          <source media="(max-width: 900px)" srcSet={portraitSrcSet} sizes="100vw" />
          <img
            {...wide}
            alt={bannerAlt}
            className="absolute inset-0 size-full object-cover object-center max-[900px]:bottom-auto max-[900px]:h-auto"
          />
        </picture>

        <ChristmasHero />
        <DonationCard />
      </div>

      <ChristmasIntro />
      <ChristmasCommunity />
      <ChristmasImpact />
      <ChristmasTestimonials />
      <ChristmasFaq />
      <ChristmasCta />
    </div>
  );
}

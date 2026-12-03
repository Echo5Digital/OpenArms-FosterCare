import { useCallback, useEffect, useSyncExternalStore, type RefObject } from "react";

const noSubscription = () => () => {};

/** Screens up to `maxWidth` wide (every screen when null), unless the visitor asked for less motion. */
function animationsWanted(maxWidth: number | null) {
  return (
    (maxWidth === null || window.matchMedia(`(max-width: ${maxWidth}px)`).matches) &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    "IntersectionObserver" in window
  );
}

/**
 * Scroll-in animations for one section. By default only on phones and tablets (up to 960px wide); pass null for
 * `maxWidth` to run them on every screen. Returns true while they are on: never on the server or during hydration, so
 * the server HTML has everything visible and still reads fine without JavaScript. While on, every element inside
 * `root` marked data-reveal gets a data-in attribute when it scrolls into view; the section's CSS does the animating.
 */
export function useScrollReveal(root: RefObject<HTMLElement | null>, maxWidth: number | null = 960) {
  const getSnapshot = useCallback(() => animationsWanted(maxWidth), [maxWidth]);
  const on = useSyncExternalStore(noSubscription, getSnapshot, () => false);

  useEffect(() => {
    const section = root.current;
    if (!on || !section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-in", "");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -40px 0px" },
    );
    section.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [on, root]);

  return on;
}

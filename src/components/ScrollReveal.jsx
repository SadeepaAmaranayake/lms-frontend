import { useEffect } from "react";

const SELECTOR = ".fade-rise:not(.in-view), .reveal-mask:not(.in-view), .media:not(.in-view)";

/**
 * Marks reveal targets with .in-view as they enter the viewport.
 * CSS keeps their animations paused until then. Watches the DOM so
 * route changes and late-rendered content are picked up automatically.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const reveal = (element) => element.classList.add("in-view");

    if (!("IntersectionObserver" in window)) {
      const revealAll = () => document.querySelectorAll(SELECTOR).forEach(reveal);
      revealAll();
      const mutations = new MutationObserver(revealAll);
      mutations.observe(document.body, { childList: true, subtree: true });
      return () => mutations.disconnect();
    }

    const intersections = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target);
            intersections.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const scan = () => document.querySelectorAll(SELECTOR).forEach((element) => intersections.observe(element));

    let frame = 0;
    const mutations = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    });

    scan();
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      mutations.disconnect();
      intersections.disconnect();
    };
  }, []);

  return null;
}

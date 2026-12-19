import { useEffect, type RefObject } from "react";

export const useScrollProgress = <T extends HTMLElement>(
  ref: RefObject<T | null>,
  cssVariable = "--scroll-progress",
) => {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const distance = Math.max(rect.height - window.innerHeight, 1);
      const progress = reduceMotion.matches
        ? 0
        : Math.min(Math.max(-rect.top / distance, 0), 1);
      element.style.setProperty(cssVariable, progress.toFixed(4));
    };

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduceMotion.addEventListener("change", schedule);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduceMotion.removeEventListener("change", schedule);
    };
  }, [ref, cssVariable]);
};

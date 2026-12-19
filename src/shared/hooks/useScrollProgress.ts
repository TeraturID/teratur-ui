import { useEffect, type RefObject } from "react";

export const useScrollProgress = <T extends HTMLElement>(
  ref: RefObject<T | null>,
  cssVariable = "--scroll-progress",
) => {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    let frame = 0;
    let active = false;

    const shouldRun = () =>
      desktopQuery.matches &&
      !reduceMotion.matches &&
      !root.classList.contains("low-end-device") &&
      !document.hidden;

    const update = () => {
      frame = 0;
      if (!shouldRun()) {
        active = false;
        return;
      }
      const rect = element.getBoundingClientRect();
      const distance = Math.max(rect.height - window.innerHeight, 1);
      const progress = Math.min(Math.max(-rect.top / distance, 0), 1);
      element.style.setProperty(cssVariable, progress.toFixed(4));
    };

    const schedule = () => {
      if (!active || frame) return;
      frame = window.requestAnimationFrame(update);
    };

    const syncActive = () => {
      const next = shouldRun();
      if (next === active) return;
      active = next;
      if (!active) {
        if (frame) {
          window.cancelAnimationFrame(frame);
          frame = 0;
        }
        element.style.setProperty(cssVariable, "0");
        return;
      }
      schedule();
    };

    active = shouldRun();
    if (active) {
      update();
    } else {
      element.style.setProperty(cssVariable, "0");
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", syncActive);
    document.addEventListener("visibilitychange", syncActive);
    desktopQuery.addEventListener("change", syncActive);
    reduceMotion.addEventListener("change", syncActive);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", syncActive);
      document.removeEventListener("visibilitychange", syncActive);
      desktopQuery.removeEventListener("change", syncActive);
      reduceMotion.removeEventListener("change", syncActive);
    };
  }, [ref, cssVariable]);
};

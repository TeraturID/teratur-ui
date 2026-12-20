import { useEffect, type RefObject } from "react";

export const useScrollProgress = <T extends HTMLElement>(
  ref: RefObject<T | null>,
  cssVariable = "--scroll-progress",
) => {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    let frame = 0;
    let active = false;
    let inView = true;

    const shouldRun = () =>
      inView &&
      desktopQuery.matches &&
      !reduceMotion.matches &&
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
        if (reduceMotion.matches || !desktopQuery.matches) {
          element.style.setProperty(cssVariable, "0");
        }
        return;
      }
      update();
    };

    active = shouldRun();
    if (active) {
      update();
    } else if (reduceMotion.matches || !desktopQuery.matches) {
      element.style.setProperty(cssVariable, "0");
    }

    const viewObserver =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (!entry) return;
              inView = entry.isIntersecting;
              syncActive();
            },
            { rootMargin: "120px 0px" },
          );
    viewObserver?.observe(element);

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", syncActive);
    document.addEventListener("visibilitychange", syncActive);
    desktopQuery.addEventListener("change", syncActive);
    reduceMotion.addEventListener("change", syncActive);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      viewObserver?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", syncActive);
      document.removeEventListener("visibilitychange", syncActive);
      desktopQuery.removeEventListener("change", syncActive);
      reduceMotion.removeEventListener("change", syncActive);
    };
  }, [ref, cssVariable]);
};

import { useLayoutEffect } from "react";

const REVEAL_SELECTOR = "[data-reveal]";

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const readDelay = (element: HTMLElement) => {
  const raw = element.getAttribute("data-reveal-delay");
  if (!raw) return;
  const value = raw.trim();
  element.style.setProperty(
    "--reveal-delay",
    /^\d+(\.\d+)?$/.test(value) ? `${value}ms` : value,
  );
};

export const useScrollReveal = (key?: string) => {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR),
    );

    if (
      prefersReducedMotion() ||
      root.classList.contains("low-end-device") ||
      typeof IntersectionObserver === "undefined" ||
      elements.length === 0
    ) {
      root.classList.remove("motion-ready");
      return;
    }

    elements.forEach((element) => {
      element.classList.remove("is-revealed");
      readDelay(element);
    });

    root.classList.add("motion-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -6% 0px" },
    );

    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      root.classList.remove("motion-ready");
    };
  }, [key]);
};

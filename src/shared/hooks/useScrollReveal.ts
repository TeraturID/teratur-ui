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

    if (
      prefersReducedMotion() ||
      typeof IntersectionObserver === "undefined"
    ) {
      root.classList.remove("motion-ready");
      return;
    }

    const observed = new WeakSet<Element>();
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

    const prepare = (element: HTMLElement) => {
      if (observed.has(element)) return;
      observed.add(element);
      element.classList.remove("is-revealed");
      readDelay(element);
      observer.observe(element);
    };

    const collect = (node: Node) => {
      if (!(node instanceof HTMLElement)) return;
      if (node.matches(REVEAL_SELECTOR)) prepare(node);
      node
        .querySelectorAll<HTMLElement>(REVEAL_SELECTOR)
        .forEach(prepare);
    };

    document
      .querySelectorAll<HTMLElement>(REVEAL_SELECTOR)
      .forEach(prepare);
    root.classList.add("motion-ready");

    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach(collect);
      });
    });
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      mutationObserver.disconnect();
      observer.disconnect();
      root.classList.remove("motion-ready");
    };
  }, [key]);
};

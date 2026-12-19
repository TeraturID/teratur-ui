export const getScrollBehavior = (): ScrollBehavior => {
  if (typeof window === "undefined") return "auto";
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  return prefersReduced ? "auto" : "smooth";
};

export const scrollToTop = (behavior: ScrollBehavior = "smooth"): void => {
  window.scrollTo({ top: 0, behavior });
};

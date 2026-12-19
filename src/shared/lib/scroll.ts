export const getScrollBehavior = (): ScrollBehavior => {
  if (typeof window === "undefined") return "auto";
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const lowEnd = document.documentElement.classList.contains("low-end-device");
  return prefersReduced || lowEnd ? "auto" : "smooth";
};

export const scrollToTop = (behavior: ScrollBehavior = "smooth"): void => {
  window.scrollTo({ top: 0, behavior });
};

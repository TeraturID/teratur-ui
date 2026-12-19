import { useEffect, useRef, useState } from "react";

export const useIsScrolled = (threshold = 8) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const lastValue = useRef(false);

  useEffect(() => {
    let frame = 0;

    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const next = window.scrollY > threshold;
        if (next === lastValue.current) return;
        lastValue.current = next;
        setIsScrolled(next);
      });
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
    };
  }, [threshold]);

  return isScrolled;
};

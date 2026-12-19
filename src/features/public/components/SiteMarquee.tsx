import React, { useEffect, useRef, useState } from "react";
import { usePageVisible } from "@/shared/hooks/usePageVisible";

const DEFAULT_ITEMS = [
  "Auto Stock Deduction",
  "Resep HPP Otomatis",
  "Just In Time Replenishment",
  "Food Waste Control",
  "Multi-Outlet",
  "Laporan Keuangan Real-Time",
  "Mode Offline-First",
  "QRIS & Multi-Payment",
];

interface SiteMarqueeProps {
  items?: string[];
  className?: string;
}

export const SiteMarquee: React.FC<SiteMarqueeProps> = ({
  items = DEFAULT_ITEMS,
  className = "",
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const pageVisible = usePageVisible();

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { rootMargin: "80px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`site-marquee ${className}`}
      role="presentation"
      data-paused={!inView || !pageVisible}
    >
      <div className="site-marquee-track">
        {[0, 1].map((group) => (
          <div
            key={group}
            className="site-marquee-group"
            aria-hidden={group === 1}
          >
            {items.map((item) => (
              <span key={`${group}-${item}`} className="site-marquee-item">
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

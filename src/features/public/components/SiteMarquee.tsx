import React from "react";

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
}) => (
  <div className={`site-marquee ${className}`} role="presentation">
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

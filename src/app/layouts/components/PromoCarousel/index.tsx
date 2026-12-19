import React from "react";
import { PromoStatusCard } from "./components/PromoStatusCard";
import { PromoBannerCarousel } from "./components/PromoBannerCarousel";
import { PromoQuickActionsCard } from "./components/PromoQuickActionsCard";
import { PromoSingleBannerCarousel } from "./components/PromoSingleBannerCarousel";
import { PromoCarouselStyles } from "./components/PromoCarouselStyles";

interface PromoCarouselProps {
  className?: string;
  showSideCards?: boolean;
}

export const PromoCarousel: React.FC<PromoCarouselProps> = ({
  className = "",
  showSideCards = true,
}) => {
  return (
    <div className={`my-3 md:my-4 w-full ${className}`}>
      {showSideCards ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
          <PromoStatusCard />
          <PromoBannerCarousel />
          <PromoQuickActionsCard />
        </div>
      ) : (
        <PromoSingleBannerCarousel />
      )}

      <PromoCarouselStyles />
    </div>
  );
};

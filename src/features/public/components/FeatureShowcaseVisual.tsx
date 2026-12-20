import React from "react";
import type { ShowcaseFeature } from "@/features/public/data/showcaseFeatures";
import { LazyImage } from "@/shared/ui/LazyImage";

interface FeatureShowcaseVisualProps {
  features: ShowcaseFeature[];
  activeIndex: number;
}

export const FeatureShowcaseVisual: React.FC<FeatureShowcaseVisualProps> = ({
  features,
  activeIndex,
}) => {
  const activeFeature = features[activeIndex] ?? features[0];
  if (!activeFeature) return null;

  return (
    <figure className="m-0 w-full">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.25rem] border border-[#0A0A0A]/10 bg-[#F6F6F6] sm:rounded-[1.5rem]">
        <div key={activeFeature.id} className="motion-enter absolute inset-0">
          <LazyImage
            src={activeFeature.image}
            width={activeFeature.imageWidth}
            height={activeFeature.imageHeight}
            alt={activeFeature.imageAlt}
            loading="lazy"
            draggable={false}
            className="h-full w-full select-none object-contain object-top"
          />
        </div>
      </div>
      <figcaption className="mt-3 text-[12px] leading-[1.5] text-[#525252]">
        Tampilan aplikasi Teratur.Id
      </figcaption>
    </figure>
  );
};

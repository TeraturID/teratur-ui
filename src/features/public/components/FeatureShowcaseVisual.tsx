import React from "react";
import type { ShowcaseFeature } from "@/features/public/data/showcaseFeatures";

interface FeatureShowcaseVisualProps {
  features: ShowcaseFeature[];
  activeIndex: number;
}

export const FeatureShowcaseVisual: React.FC<FeatureShowcaseVisualProps> = ({
  features,
  activeIndex,
}) => (
  <figure className="m-0 w-full">
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.25rem] border border-[#0A0A0A]/10 bg-[#F6F6F6] sm:rounded-[1.5rem]">
      {features.map((feature, index) => {
        const active = activeIndex === index;
        return (
          <div
            key={feature.id}
            aria-hidden={active ? undefined : true}
            className={`absolute inset-0 transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${
              active
                ? "z-10 scale-100 opacity-100"
                : "z-0 scale-[0.985] opacity-0"
            }`}
          >
            <img
              src={feature.image}
              width={feature.imageWidth}
              height={feature.imageHeight}
              alt={feature.imageAlt}
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
              draggable={false}
              className="h-full w-full select-none object-contain object-top"
            />
          </div>
        );
      })}
    </div>
    <figcaption className="mt-3 text-[12px] leading-[1.5] text-[#525252]">
      Tampilan aplikasi Teratur.Id
    </figcaption>
  </figure>
);

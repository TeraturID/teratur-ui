import React from "react";

export interface MarketingFeature {
  icon: React.ElementType;
  title: string;
  desc: string;
  iconBg: string;
  iconColor: string;
}

interface MarketingFeatureGridProps {
  tag: string;
  title: string;
  description: string;
  features: MarketingFeature[];
}

export const MarketingFeatureGrid: React.FC<MarketingFeatureGridProps> = ({
  tag,
  title,
  description,
  features,
}) => {
  return (
    <section className="public-section bg-white">
      <div className="public-container">
        <div
          className="mb-10 grid gap-6 sm:mb-14 lg:grid-cols-12 lg:items-end"
          data-reveal="fade-up"
        >
          <div className="lg:col-span-7">
            <span className="public-eyebrow text-[#0066FF]">{tag}</span>
            <h2 className="public-h2 mt-4 max-w-3xl">{title}</h2>
          </div>
          <p className="public-lead lg:col-span-5">{description}</p>
        </div>

        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <article
                key={feat.title}
                data-reveal="fade-up"
                data-reveal-delay={String((index % 3) * 80)}
                className="group border-t border-[#0A0A0A]/10 pt-6"
              >
                <div className="flex items-start justify-between">
                  <span className="site-icon-tile transition-transform duration-500 ease-out group-hover:-rotate-3 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[0.66rem] text-[#0A0A0A]/30">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="public-h4 mt-6 text-[1.35rem]">{feat.title}</h3>
                <p className="mt-2.5 max-w-md text-[0.86rem] leading-relaxed text-[#525252]">
                  {feat.desc}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

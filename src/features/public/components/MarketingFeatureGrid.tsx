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
    <div className="space-y-8">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-[11px] font-bold text-[#84C163] uppercase tracking-wider bg-[#84C163]/10 px-2.5 py-1 rounded-md inline-block">
          {tag}
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          {title}
        </h2>
        <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
          {description}
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map((feat, i) => {
          const Icon = feat.icon;
          return (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-lg hover:border-[#84C163]/30 transition-all duration-300 group"
            >
              <div
                className={`w-12 h-12 ${feat.iconBg} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition`}
              >
                <Icon className={`w-6 h-6 ${feat.iconColor}`} />
              </div>
              <h3 className="text-base font-extrabold text-slate-900 mb-2">
                {feat.title}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                {feat.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

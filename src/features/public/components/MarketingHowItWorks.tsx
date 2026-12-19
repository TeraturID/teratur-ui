import React from "react";

export interface MarketingStep {
  step: string;
  title: string;
  desc: string;
}

interface MarketingHowItWorksProps {
  title: string;
  steps: MarketingStep[];
  showConnector?: boolean;
}

const HowItWorksItem: React.FC<{ step: MarketingStep; className: string }> = ({
  step,
  className,
}) => {
  return (
    <div className={className}>
      <div className="w-12 h-12 rounded-2xl bg-[#84C163] text-white flex items-center justify-center font-black text-base shadow-md shadow-[#84C163]/25">
        {step.step}
      </div>
      <h3 className="text-base font-extrabold text-slate-900">{step.title}</h3>
      <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
    </div>
  );
};

export const MarketingHowItWorks: React.FC<MarketingHowItWorksProps> = ({
  title,
  steps,
  showConnector = false,
}) => {
  return (
    <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-8">
      <div className="text-center space-y-2" data-reveal>
        <span className="text-[11px] font-bold text-[#84C163] uppercase tracking-wider bg-[#84C163]/10 px-2.5 py-1 rounded-md inline-block">
          CARA KERJA
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          {title}
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((step, i) =>
          showConnector ? (
            <div
              key={i}
              className="relative"
              data-reveal
              data-reveal-delay={String(i * 70)}
            >
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-6 left-full w-full border-t-2 border-dashed border-slate-200 z-0" />
              )}
              <HowItWorksItem
                step={step}
                className="relative z-10 space-y-3"
              />
            </div>
          ) : (
            <div key={i} data-reveal data-reveal-delay={String(i * 70)}>
              <HowItWorksItem step={step} className="space-y-3" />
            </div>
          )
        )}
      </div>
    </div>
  );
};

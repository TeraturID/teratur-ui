import React from "react";
import { ArrowRight } from "lucide-react";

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

export const MarketingHowItWorks: React.FC<MarketingHowItWorksProps> = ({
  title,
  steps,
  showConnector = false,
}) => {
  return (
    <section className="public-section bg-[#f7f6f5]">
      <div className="public-container">
        <div className="mb-10 max-w-3xl sm:mb-14" data-reveal="fade-up">
          <span className="public-eyebrow text-[#006aff]">CARA KERJA</span>
          <h2 className="public-h2 mt-4">{title}</h2>
        </div>

        <div className="grid gap-x-6 gap-y-10 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.step}
              data-reveal="fade-up"
              data-reveal-delay={String(index * 90)}
              className="border-t border-black/10 pt-6"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#030303] font-mono text-[0.72rem] font-semibold text-[#84c163]">
                  {step.step}
                </span>
                {showConnector && index < steps.length - 1 && (
                  <ArrowRight className="hidden h-4 w-4 text-black/25 md:block" />
                )}
              </div>
              <h3 className="public-h4 mt-5 text-[1.35rem]">{step.title}</h3>
              <p className="mt-2.5 max-w-sm text-[0.86rem] leading-relaxed text-[#5f5f5f]">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

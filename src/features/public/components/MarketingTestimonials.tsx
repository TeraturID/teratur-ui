import React from "react";
import { Star } from "lucide-react";

export interface MarketingTestimonial {
  name: string;
  role: string;
  quote: string;
  rating: number;
}

interface MarketingTestimonialsProps {
  title: string;
  testimonials: MarketingTestimonial[];
}

export const MarketingTestimonials: React.FC<MarketingTestimonialsProps> = ({
  title,
  testimonials,
}) => {
  return (
    <div className="space-y-6">
      <h2
        className="text-2xl font-extrabold text-slate-900 text-center"
        data-reveal
      >
        {title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.map((t, i) => (
          <div
            key={i}
            data-reveal
            data-reveal-delay={String((i % 2) * 80)}
            className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4 transition-[translate,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:shadow-md hover:border-[#84C163]/25"
          >
            <div className="flex items-center gap-1">
              {Array.from({ length: t.rating }).map((_, j) => (
                <Star
                  key={j}
                  className="w-4 h-4 text-amber-400 fill-amber-400"
                />
              ))}
            </div>
            <p className="text-slate-700 text-sm leading-relaxed italic">
              "{t.quote}"
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#84C163] flex items-center justify-center text-white font-extrabold text-sm">
                {t.name[0]}
              </div>
              <div>
                <p className="text-xs font-extrabold text-slate-900">
                  {t.name}
                </p>
                <p className="text-[10px] text-slate-400">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

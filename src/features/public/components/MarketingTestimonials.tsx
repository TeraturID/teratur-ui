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
    <section className="public-section bg-[#030303] text-white">
      <div className="public-container">
        <div className="mb-10 max-w-2xl sm:mb-14" data-reveal="fade-up">
          <span className="public-eyebrow text-[#84c163]">TESTIMONI</span>
          <h2 className="public-h2 mt-4 text-white">{title}</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:gap-5">
          {testimonials.map((testimonial, index) => (
            <figure
              key={testimonial.name}
              data-reveal="fade-up"
              data-reveal-delay={String(index * 100)}
              className="flex flex-col justify-between rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-7 transition-[border-color,background-color,transform] duration-500 hover:-translate-y-1 hover:border-[#84c163]/35 hover:bg-white/[0.06] sm:p-9"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: testimonial.rating }).map(
                    (_, starIndex) => (
                      <Star
                        key={starIndex}
                        className="h-3.5 w-3.5 fill-amber-400"
                      />
                    ),
                  )}
                </div>
                <blockquote className="mt-5 text-[1.02rem] leading-relaxed text-white/85">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-8 flex items-center gap-3 border-t border-white/10 pt-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#84c163] text-[0.82rem] font-semibold text-[#030303]">
                  {testimonial.name[0]}
                </span>
                <span>
                  <span className="block text-[0.84rem] font-semibold text-white">
                    {testimonial.name}
                  </span>
                  <span className="mt-0.5 block text-[0.7rem] text-white/45">
                    {testimonial.role}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

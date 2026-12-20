import React from "react";
import { Carousel } from "antd";
import { PROMO_BANNERS } from "../data/promoBanners";

export const PromoBannerCarousel: React.FC = () => (
          <div className="lg:col-span-6 overflow-hidden rounded-xl sm:rounded-2xl shadow-[0_4px_20px_rgba(10, 10, 10, 0.03)] border border-[#E2E2E2]/80 bg-white">
            <Carousel
              autoplay
              effect="fade"
              autoplaySpeed={5000}
              className="teratur-carousel h-full"
            >
              {PROMO_BANNERS.map((banner) => (
                <div key={banner.id} className="relative outline-none">
                  <div className="w-full aspect-[4/1] lg:aspect-auto lg:h-[200px] relative overflow-hidden rounded-xl sm:rounded-2xl bg-[#F6F6F6] flex items-center justify-center">
                    <img
                      src={banner.image}
                      alt={banner.alt}
                      width={1000}
                      height={250}
                      className="w-full h-full object-cover object-center rounded-xl sm:rounded-2xl select-none block"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              ))}
            </Carousel>
          </div>
);

import React from "react";
import { Carousel } from "antd";
import { PROMO_BANNERS } from "../data/promoBanners";

export const PromoSingleBannerCarousel: React.FC = () => (
        <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-2xl shadow-sm border border-[#E2E2E2]/80 bg-white">
          <Carousel
            autoplay
            effect="fade"
            autoplaySpeed={5000}
            className="teratur-carousel"
          >
            {PROMO_BANNERS.map((banner) => (
              <div key={banner.id} className="relative outline-none">
                <div className="w-full aspect-[4/1] relative overflow-hidden rounded-2xl bg-[#F6F6F6] flex items-center justify-center">
                  <img
                    src={banner.image}
                    alt={banner.alt}
                    width={1000}
                    height={250}
                    className="w-full h-full object-cover object-center rounded-2xl select-none"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            ))}
          </Carousel>
        </div>
);

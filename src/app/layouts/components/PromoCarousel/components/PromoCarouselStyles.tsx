import React from "react";

export const PromoCarouselStyles: React.FC = () => (
      <style>{`
        .teratur-carousel {
          line-height: 0;
        }
        .teratur-carousel .slick-slider,
        .teratur-carousel .slick-list,
        .teratur-carousel .slick-track {
          border-radius: inherit;
        }
        .teratur-carousel .slick-slide {
          overflow: hidden;
          border-radius: inherit;
        }
        .teratur-carousel .slick-slide > div {
          display: block;
          width: 100%;
          height: 100%;
        }
        .teratur-carousel .ant-carousel .slick-dots li button {
          background: #ffffff !important;
          opacity: 0.65;
          height: 3px !important;
          border-radius: 2px !important;
          transition: all 0.3s ease !important;
          box-shadow: 0 1px 4px rgba(10, 10, 10, 0.3);
        }
        .teratur-carousel .ant-carousel .slick-dots li.slick-active button {
          background: #0066FF !important;
          opacity: 1;
          width: 22px !important;
        }
        .teratur-carousel .ant-carousel .slick-dots {
          bottom: 10px !important;
          justify-content: center !important;
          padding: 0 !important;
        }
        @media (max-width: 640px) {
          .teratur-carousel .ant-carousel .slick-dots {
            bottom: 4px !important;
          }
          .teratur-carousel .ant-carousel .slick-dots li button {
            height: 2px !important;
          }
          .teratur-carousel .ant-carousel .slick-dots li.slick-active button {
            width: 14px !important;
          }
        }
      `}</style>
);

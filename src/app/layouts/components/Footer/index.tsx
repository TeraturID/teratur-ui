import React from "react";
import { FooterNewsletter } from "./FooterNewsletter";
import { FooterBrandColumn } from "./FooterBrandColumn";
import { FooterNavColumns } from "./FooterNavColumns";
import { FooterContactColumn } from "./FooterContactColumn";
import { FooterBottomBar } from "./FooterBottomBar";

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-[#030303] text-white">
      <div className="public-container pb-8 pt-16 sm:pt-24">
        <FooterNewsletter />

        <div className="grid grid-cols-1 gap-10 border-b border-white/12 pb-12 pt-14 sm:grid-cols-2 lg:grid-cols-12">
          <FooterBrandColumn />
          <FooterNavColumns />
          <FooterContactColumn />
        </div>

        <FooterBottomBar />
      </div>
    </footer>
  );
};

import React from "react";
import { FooterNewsletter } from "./FooterNewsletter";
import { FooterBrandColumn } from "./FooterBrandColumn";
import { FooterNavColumns } from "./FooterNavColumns";
import { FooterContactColumn } from "./FooterContactColumn";
import { FooterBottomBar } from "./FooterBottomBar";

export const Footer: React.FC = () => {
  return (
    <footer
      id="contact"
      className="bg-slate-900 text-white pt-12 sm:pt-16 pb-8 mt-10 sm:mt-16 rounded-t-2xl sm:rounded-t-3xl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <FooterNewsletter />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-slate-800 text-xs">
          <FooterBrandColumn />
          <FooterNavColumns />
          <FooterContactColumn />
        </div>

        <FooterBottomBar />
      </div>
    </footer>
  );
};

import React from "react";
import { Flattext } from "@/shared/ui/Flattext";
import { SHOWCASE_FEATURES } from "@/features/public/data/showcaseFeatures";
import { FeatureLayoutOne } from "./FeatureLayoutOne";
import { FeatureLayoutTwo } from "./FeatureLayoutTwo";
import { FeatureLayoutThree } from "./FeatureLayoutThree";

export const FeaturesShowcase: React.FC = () => {
  return (
    <div id="master" className="w-full overflow-hidden">
      <section className="pt-20 pb-8 sm:pt-20 sm:pb-12 rounded-2xl">
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-4"
          data-reveal="fade-up"
        >
          <div>
            <Flattext text="Fitur Unggulan Teratur.Id" cls="text-blue-500/70" />
            <h2 className=" inline-flex items-center  gap-1.5 text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mt-3 tracking-tight">
              Kenali fitur yang bikin semuanya lebih teratur.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-500 font-medium max-w-md leading-relaxed">
            Solusi lengkap pengelolaan stok, HPP, &amp; keuangan outlet Anda
            secara terstruktur tanpa proses manual yang rumit.
          </p>
        </div>
      </section>

      {SHOWCASE_FEATURES.map((feature, index) => {
        if (feature.layout === "layout-1") {
          return (
            <FeatureLayoutOne
              key={feature.id}
              feature={feature}
              index={index}
            />
          );
        }
        if (feature.layout === "layout-2") {
          return <FeatureLayoutTwo key={feature.id} feature={feature} />;
        }
        return <FeatureLayoutThree key={feature.id} feature={feature} />;
      })}
    </div>
  );
};

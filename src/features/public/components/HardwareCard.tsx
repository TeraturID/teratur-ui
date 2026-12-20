import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import { HARDWARE_ITEMS } from "@/features/public/data/hardwareItems";

export const HardwareCard: React.FC<{
  item: (typeof HARDWARE_ITEMS)[number];
  delay?: number;
}> = ({ item, delay = 0 }) => {
  const IconComp = item.icon;

  return (
    <article
      data-reveal="fade-up"
      data-reveal-delay={String(delay)}
      className="group flex flex-col rounded-[1.9rem] border border-[#0A0A0A]/10 bg-[#F6F6F6] p-3 transition-shadow duration-500 hover:shadow-[0_24px_60px_rgba(10, 10, 10,0.08)]"
    >
      <div className="relative flex aspect-[16/8] items-center justify-center overflow-hidden rounded-[1.45rem] bg-[#0A0A0A] text-white">
        <div className="site-dot-grid absolute inset-0 opacity-20" />
        <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[0.64rem] font-semibold uppercase tracking-wider text-white/80">
          {item.tag}
        </span>
        <div className="relative flex h-24 w-24 items-center justify-center rounded-[1.75rem] border border-white/15 bg-white/10 transition-transform duration-500 ease-out group-hover:-rotate-3 group-hover:scale-105">
          <IconComp className="h-11 w-11 text-[#48C92B]" />
        </div>
        <span className="absolute bottom-5 left-5 font-mono text-[0.6rem] text-white/35">
          TERATUR / HARDWARE
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <span className="public-eyebrow text-[#0066FF]">{item.category}</span>
        <h2 className="public-h4 mt-2.5 text-[1.55rem]">{item.name}</h2>
        <p className="mt-2.5 text-[0.86rem] leading-relaxed text-[#525252]">
          {item.desc}
        </p>

        <div className="mt-5 grid gap-2 border-t border-[#0A0A0A]/10 pt-5">
          {item.features.map((feat) => (
            <div
              key={feat}
              className="flex items-center gap-2.5 text-[0.78rem] font-medium text-[#262626]"
            >
              <Check className="h-4 w-4 shrink-0 text-[#1D7F0E]" />
              <span>{feat}</span>
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-end justify-between gap-4 border-t border-[#0A0A0A]/10 pt-5">
          <div>
            <span className="block text-[0.68rem] text-[#A3A3A3]">
              Harga Resmi
            </span>
            <span className="public-display mt-1 block text-[1.65rem] leading-none">
              {item.price}
            </span>
          </div>
          <Link
            to={ROUTES.KONTAK}
            className="btn-site btn-site-primary btn-site-sm"
          >
            Pesan Hardware
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
};

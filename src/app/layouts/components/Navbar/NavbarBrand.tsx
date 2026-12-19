import React from "react";
import { Link } from "react-router-dom";
import { IloveTeraturLogo } from "@/shared/assets";
import { ROUTES } from "@/shared/constants/routes";

interface NavbarBrandProps {
  transparent: boolean;
  onNavigate: () => void;
}

export const NavbarBrand: React.FC<NavbarBrandProps> = ({
  transparent,
  onNavigate,
}) => (
  <Link
    to={ROUTES.LANDING}
    onClick={onNavigate}
    className="group flex shrink-0 items-center gap-2.5"
    aria-label="Teratur.Id Beranda"
  >
    <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-[0.6rem] bg-white p-1 shadow-sm ring-1 ring-black/5">
      <img
        src={IloveTeraturLogo}
        alt="Teratur Logo"
        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
      />
    </span>
    <span className="flex flex-col justify-center">
      <span className="text-[1.08rem] font-bold leading-none tracking-[-0.035em]">
        Teratur
        <span className={transparent ? "text-[#84c163]" : "text-[#5f9c42]"}>
          .Id
        </span>
      </span>
      <span
        className={`mt-1 hidden text-[0.55rem] font-medium leading-tight tracking-[0.02em] xl:block ${
          transparent ? "text-white/60" : "text-[#737373]"
        }`}
      >
        Cashier, Inventory &amp; Financial System
      </span>
    </span>
  </Link>
);

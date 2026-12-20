import React from "react";
import { Link } from "react-router-dom";
import {
  IloveTeraturLogo,
  IloveTeraturLogoDimensions,
} from "@/shared/assets";
import { ROUTES } from "@/shared/constants/routes";
import { LazyImage } from "@/shared/ui/LazyImage";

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
    className="group inline-flex shrink-0 items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
    aria-label="Teratur.Id Beranda"
  >
    <LazyImage
      src={IloveTeraturLogo}
      alt=""
      width={IloveTeraturLogoDimensions.width}
      height={IloveTeraturLogoDimensions.height}
      loading="eager"
      fetchPriority="high"
      placeholderClassName="bg-current/10"
      fallbackClassName="bg-current/10"
      className="h-7 w-7 object-contain transition-transform duration-300 group-hover:scale-[1.04] motion-reduce:transition-none"
    />
    <span className="font-display text-[1.2rem] font-semibold leading-none tracking-[-0.045em]">
      Teratur
      <span className={transparent ? "text-[#48C92B]" : "text-[#1D7F0E]"}>
        .Id
      </span>
    </span>
  </Link>
);

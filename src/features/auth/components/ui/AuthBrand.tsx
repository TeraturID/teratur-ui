import React from "react";
import { Link } from "react-router-dom";
import {
  IloveTeraturLogo,
  IloveTeraturLogoDimensions,
} from "@/shared/assets";
import { ROUTES } from "@/shared/constants/routes";
import { LazyImage } from "@/shared/ui/LazyImage";

interface AuthBrandProps {
  inverted?: boolean;
  className?: string;
}

export const AuthBrand: React.FC<AuthBrandProps> = ({
  inverted = false,
  className = "",
}) => (
  <Link
    to={ROUTES.LANDING}
    aria-label="Teratur.Id Beranda"
    className={`inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current ${className}`}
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
      className="h-7 w-7 object-contain"
    />
    <span
      className={`font-display text-[1.08rem] font-semibold leading-none tracking-[-0.04em] ${
        inverted ? "text-white" : "text-[#0A0A0A]"
      }`}
    >
      Teratur
      <span className={inverted ? "text-[#48C92B]" : "text-[#1D7F0E]"}>
        .Id
      </span>
    </span>
  </Link>
);

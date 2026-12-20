import React from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";

interface NavbarActionsProps {
  transparent: boolean;
  onNavigate: () => void;
}

export const NavbarActions: React.FC<NavbarActionsProps> = ({
  transparent,
  onNavigate,
}) => (
  <div className="hidden shrink-0 items-center gap-1 lg:flex">
    <Link
      to={ROUTES.AUTH.LOGIN}
      onClick={onNavigate}
      className="rounded-full px-3 py-2 text-[15px] leading-[1.4] tracking-[-0.005em] transition-opacity duration-200 hover:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current motion-reduce:transition-none"
    >
      Masuk
    </Link>
    <Link
      to={ROUTES.AUTH.REGISTER}
      onClick={onNavigate}
      className={`inline-flex h-10 items-center justify-center rounded-full px-4 text-[14px] font-medium leading-none transition-[background-color,color,transform] duration-200 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current motion-reduce:transform-none motion-reduce:transition-none ${
        transparent
          ? "bg-white text-[#0A0A0A] hover:bg-white/90"
          : "bg-[#0A0A0A] text-white hover:bg-[#262626]"
      }`}
    >
      Coba Gratis
    </Link>
  </div>
);

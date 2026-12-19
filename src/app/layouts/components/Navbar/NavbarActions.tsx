import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";

interface NavbarActionsProps {
  transparent: boolean;
}

export const NavbarActions: React.FC<NavbarActionsProps> = ({
  transparent,
}) => (
  <div className="hidden shrink-0 items-center gap-2 md:flex">
    <Link
      to={ROUTES.AUTH.LOGIN}
      className="rounded-lg px-3 py-2 text-[0.82rem] font-medium transition-colors duration-200 hover:text-[#006aff]"
    >
      Masuk
    </Link>
    <Link
      to={ROUTES.AUTH.REGISTER}
      className={`btn-site btn-site-sm ${transparent ? "btn-site-light" : "btn-site-primary"}`}
    >
      Coba Gratis
      <ArrowRight className="h-3.5 w-3.5" />
    </Link>
  </div>
);

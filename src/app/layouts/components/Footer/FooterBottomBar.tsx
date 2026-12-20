import React from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";
import { PwaInstallButton } from "@/shared/pwa";

const legalLink = "transition-colors hover:text-white";

export const FooterBottomBar: React.FC = () => (
  <div className="flex flex-col items-center justify-between gap-4 pt-6 text-center text-[0.72rem] text-white/40 md:flex-row md:text-left">
    <p>
      © {new Date().getFullYear()} Teratur.Id Platform. All rights reserved.
    </p>
    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
      <Link to={ROUTES.BANTUAN} className={legalLink}>
        Pusat Bantuan
      </Link>
      <Link to={ROUTES.KONTAK} className={legalLink}>
        Kontak Tim
      </Link>
      <Link to={ROUTES.PRIVACY} className={legalLink}>
        Kebijakan Privasi
      </Link>
      <Link to={ROUTES.TERMS} className={legalLink}>
        Syarat &amp; Ketentuan
      </Link>
      <PwaInstallButton variant="footer" />
    </div>
  </div>
);

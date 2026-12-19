import React from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";

export const FooterBottomBar: React.FC = () => (
  <>
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-3 text-center md:text-left">
          <p>
            © {new Date().getFullYear()} Teratur.Id Platform. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to={ROUTES.BANTUAN}
              className="hover:text-slate-300 transition-colors"
            >
              Pusat Bantuan
            </Link>
            <Link
              to={ROUTES.KONTAK}
              className="hover:text-slate-300 transition-colors"
            >
              Kontak Tim
            </Link>
            <Link
              to={ROUTES.PRIVACY}
              className="hover:text-slate-300 transition-colors"
            >
              Kebijakan Privasi
            </Link>
            <Link
              to={ROUTES.TERMS}
              className="hover:text-slate-300 transition-colors"
            >
              Syarat &amp; Ketentuan
            </Link>
          </div>
        </div>
  </>
);

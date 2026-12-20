import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";

interface MarketingCtaBannerProps {
  tag: string;
  title: string;
  description: string;
  showLoginLink?: boolean;
}

export const MarketingCtaBanner: React.FC<MarketingCtaBannerProps> = ({
  // tag,
  title,
  description,
  showLoginLink = false,
}) => {
  return (
    <section className="relative overflow-hidden bg-[#0066FF] text-white">
      <div className="site-dot-grid pointer-events-none absolute inset-0 opacity-20" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/15" />

      <div
        className="public-container relative py-[clamp(4rem,7vw,7rem)]"
        data-reveal="fade-up"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            {/* <span className="public-eyebrow text-white/70">{tag}</span> */}
            <h2 className="public-h2 mt-4 max-w-3xl text-white">{title}</h2>
            <p className="mt-4 max-w-2xl text-[0.94rem] leading-relaxed text-white/75">
              {description}
            </p>
            {showLoginLink && (
              <p className="mt-5 text-[0.78rem] text-white/60">
                Sudah bergabung?{" "}
                <Link
                  to={ROUTES.AUTH.LOGIN}
                  className="font-semibold text-white underline underline-offset-4 transition-colors hover:text-white/80"
                >
                  Masuk ke Dashboard
                </Link>
              </p>
            )}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
            <Link
              to={ROUTES.AUTH.REGISTER}
              className="btn-site btn-site-light"
            >
              Mulai Uji Coba Gratis
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to={ROUTES.KONTAK}
              className="btn-site btn-site-outline-light"
            >
              Jadwalkan Demo
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

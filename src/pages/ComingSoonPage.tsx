import React from "react";
import { Link } from "react-router-dom";
import { Clock, Rocket, ArrowLeft } from "lucide-react";
import DashboardLayout from "../layouts/dashboard/default";
import { ROUTES } from "../router/routes";

interface ComingSoonPageProps {
  title?: string;
  description?: string;
}

const ComingSoonPage: React.FC<ComingSoonPageProps> = ({
  title = "Fitur Sedang Dalam Pengembangan",
  description = "Halaman ini sedang disiapkan oleh tim TERATUR ID untuk memberikan pengalaman manajemen bisnis terbaik bagi Anda.",
}) => {
  return (
    <DashboardLayout>
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
        {/* Animated Icon Badge */}
        <div className="relative mb-6">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-br from-[#84C163]/20 to-[#337DBC]/20 flex items-center justify-center text-[#337DBC] border border-[#337DBC]/20 shadow-lg shadow-[#337DBC]/5">
            <Rocket className="w-10 h-10 sm:w-12 sm:h-12 text-[#337DBC] animate-bounce" />
          </div>
          <div className="absolute -bottom-1 -right-1 bg-[#84C163] text-white p-1.5 rounded-full shadow">
            <Clock className="w-4 h-4" />
          </div>
        </div>

        {/* Heading & Text */}
        <span className="px-3.5 py-1 rounded-full bg-[#E8F5E9] text-[#2E7D32] text-xs font-bold uppercase tracking-wider mb-3">
          Segera Hadir / Coming Soon
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B] mb-3 max-w-md">
          {title}
        </h2>
        <p className="text-sm sm:text-base text-[#64748B] max-w-lg mb-8 leading-relaxed">
          {description}
        </p>

        {/* Action Button */}
        <Link
          to={ROUTES.DASHBOARD.HOME}
          className="inline-flex items-center gap-2 bg-[#337DBC] hover:bg-[#28669b] text-white font-semibold px-5 py-2.5 rounded-xl transition shadow-md hover:shadow-lg text-sm"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Dashboard
        </Link>
      </div>
    </DashboardLayout>
  );
};

export default ComingSoonPage;

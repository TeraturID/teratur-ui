import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";

export const BlogDetailNotFound: React.FC = () => {
  return (
    <div className="pt-36 pb-20 text-center space-y-4 max-w-md mx-auto">
      <h2 className="text-3xl font-black text-slate-900">
        Artikel Tidak Ditemukan
      </h2>
      <p className="text-slate-500 text-sm">
        Artikel yang Anda cari tidak tersedia atau telah dipindahkan.
      </p>
      <Link
        to={ROUTES.BLOG}
        className="inline-flex items-center gap-2 bg-[#84C163] text-white px-5 py-2.5 rounded-xl font-bold text-xs"
      >
        <ArrowLeft className="w-4 h-4" /> Kembali ke Blog
      </Link>
    </div>
  );
};

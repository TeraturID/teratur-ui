import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";

export const BlogDetailNotFound: React.FC = () => {
  return (
    <section className="flex min-h-[70vh] items-center bg-[#F6F6F6] pb-20 pt-[9rem]">
      <div className="public-container text-center" data-reveal="fade-up">
        <span className="public-eyebrow text-[#0066FF]">404 — Blog</span>
        <h1 className="public-h2 mt-4">Artikel Tidak Ditemukan</h1>
        <p className="public-lead mx-auto mt-4 max-w-md">
          Artikel yang Anda cari tidak tersedia atau telah dipindahkan.
        </p>
        <Link
          to={ROUTES.BLOG}
          className="btn-site btn-site-dark mt-7"
        >
          <ArrowLeft className="h-4 w-4" /> Kembali ke Blog
        </Link>
      </div>
    </section>
  );
};

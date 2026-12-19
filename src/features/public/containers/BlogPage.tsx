import React, { useEffect } from "react";
import { PublicLayout } from "@/app/layouts/PublicLayout";
import { Seo } from "@/shared/ui/Seo";
import { Clock, ArrowRight, User, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";
import { BLOG_POSTS } from "@/features/public/data/blogData";
import AOS from "aos";
import "aos/dist/aos.css";

export const BlogPage: React.FC = () => {
  useEffect(() => {
    AOS.init({
      duration: 500,
      once: true,
      easing: "ease-out-cubic",
      offset: 20,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <PublicLayout>
      <Seo
        title="Blog & Insight Bisnis F&B"
        description="Artikel praktis seputar manajemen kasir, efisiensi bahan baku, HPP, stok, dan strategi meningkatkan profitabilitas bisnis F&B."
        path={ROUTES.BLOG}
      />
      <div className="pt-2 sm:pt-4 pb-20 bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          {/* Breadcrumb Nav */}
          <nav
            className="flex items-center gap-2 text-xs font-semibold text-slate-500 max-w-6xl mx-auto"
            aria-label="Breadcrumb"
          >
            <Link
              to={ROUTES.LANDING}
              className="hover:text-[#84C163] transition-colors"
            >
              Beranda
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-800">Blog & Insight</span>
          </nav>

          {/* Header */}
          <div className="text-center space-y-4 max-w-3xl mx-auto" data-aos="fade-up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#84C163]/15 text-[#84C163] border border-[#84C163]/30 text-xs font-extrabold uppercase tracking-wider">
              📚 Blog &amp; Insight Bisnis TERATUR
            </span>
            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
              Edukasi &amp; Tips Kelola Bisnis F&amp;B Modern
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Kumpulan artikel praktis seputar manajemen kasir, efisiensi bahan baku, dan strategi menaikkan profitabilitas usaha.
            </p>
          </div>

          {/* Grid Artikel */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8" data-aos="fade-up">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="h-56 overflow-hidden relative">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#84C163]">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-6 sm:p-8 space-y-3">
                    <div className="flex items-center gap-4 text-xs text-slate-400 font-medium">
                      <span className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-[#84C163]" /> {post.author}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {post.readTime}
                      </span>
                    </div>

                    <h2 className="text-xl font-extrabold text-slate-900 leading-snug group-hover:text-[#84C163] transition">
                      <Link to={`/blog/${post.id}`}>{post.title}</Link>
                    </h2>

                    <p className="text-slate-600 text-sm leading-relaxed">
                      {post.snippet}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-6 pt-2">
                  <Link
                    to={`/blog/${post.id}`}
                    className="inline-flex items-center gap-2 text-xs font-extrabold text-[#84C163] hover:text-[#72ad52] transition"
                  >
                    Baca Selengkapnya <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

        </div>
      </div>
    </PublicLayout>
  );
};


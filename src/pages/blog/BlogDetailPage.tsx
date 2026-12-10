import React, { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { UsersLayout } from "../../layouts";
import { Seo } from "../../components";
import { BLOG_POSTS } from "./blogData";
import { ArrowLeft, Clock, Tag, ChevronRight } from "lucide-react";
import { ROUTES } from "../../router/routes";
import AOS from "aos";
import "aos/dist/aos.css";

const BlogDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({
      duration: 500,
      once: true,
      easing: "ease-out-cubic",
      offset: 20,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  const post = BLOG_POSTS.find((p) => p.id === id);

  if (!post) {
    return (
      <UsersLayout>
        <Seo
          title="Artikel Tidak Ditemukan"
          description="Artikel yang Anda cari tidak tersedia atau telah dipindahkan."
          path={ROUTES.BLOG}
          noIndex
        />
        <div className="pt-36 pb-20 text-center space-y-4 max-w-md mx-auto">
          <h2 className="text-3xl font-black text-slate-900">Artikel Tidak Ditemukan</h2>
          <p className="text-slate-500 text-sm">Artikel yang Anda cari tidak tersedia atau telah dipindahkan.</p>
          <Link
            to={ROUTES.BLOG}
            className="inline-flex items-center gap-2 bg-[#84C163] text-white px-5 py-2.5 rounded-xl font-bold text-xs"
          >
            <ArrowLeft className="w-4 h-4" /> Kembali ke Blog
          </Link>
        </div>
      </UsersLayout>
    );
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 2);

  return (
    <UsersLayout>
      <Seo
        title={post.title}
        description={post.snippet}
        path={`${ROUTES.BLOG}/${post.id}`}
        image={post.image}
        type="article"
      />
      <article className="pt-2 sm:pt-4 pb-20 bg-slate-50 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Breadcrumb & Back */}
          <div className="flex items-center justify-between text-xs text-slate-400 font-medium" data-aos="fade-down">
            <button
              onClick={() => navigate(ROUTES.BLOG)}
              className="flex items-center gap-1.5 text-slate-600 hover:text-[#84C163] transition font-bold"
            >
              <ArrowLeft className="w-4 h-4" /> Kembali ke Daftar Artikel
            </button>
            <div className="flex items-center gap-1">
              <Link to={ROUTES.LANDING} className="hover:text-[#84C163]">Beranda</Link>
              <ChevronRight className="w-3 h-3" />
              <Link to={ROUTES.BLOG} className="hover:text-[#84C163]">Blog</Link>
              <ChevronRight className="w-3 h-3" />
              <span className="text-slate-800 font-bold truncate max-w-[150px]">{post.category}</span>
            </div>
          </div>

          {/* Header Artikel */}
          <div className="space-y-4" data-aos="fade-up">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#84C163]/15 text-[#84C163] border border-[#84C163]/30 text-xs font-extrabold uppercase tracking-wider">
              {post.category}
            </span>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-y border-slate-200 py-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#84C163] flex items-center justify-center text-white font-extrabold text-sm shadow-md">
                  {post.author[0]}
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-slate-900">{post.author}</h4>
                  <p className="text-[10px] text-slate-400">{post.authorRole}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs text-slate-400 font-medium">
                <span>{post.date}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#84C163]" /> {post.readTime}
                </span>
              </div>
            </div>
          </div>

          {/* Gambar Sampul Feature */}
          <div className="h-[300px] sm:h-[450px] rounded-3xl overflow-hidden shadow-xl border border-slate-200 relative">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Body Konten Artikel */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-slate-200 shadow-sm space-y-6 text-slate-700 leading-relaxed font-sans text-base sm:text-lg">
            {post.content.map((paragraph, idx) => {
              if (paragraph.startsWith("### ")) {
                return (
                  <h3 key={idx} className="text-xl sm:text-2xl font-black text-slate-900 pt-4 border-t border-slate-100">
                    {paragraph.replace("### ", "")}
                  </h3>
                );
              }
              return (
                <p key={idx} className="text-slate-600 leading-relaxed">
                  {paragraph}
                </p>
              );
            })}

            {/* Tags */}
            <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                <Tag className="w-3.5 h-3.5" /> Topik:
              </span>
              {post.tags.map((tag, tIdx) => (
                <span
                  key={tIdx}
                  className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold hover:bg-[#84C163]/15 hover:text-[#84C163] transition cursor-pointer"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Banner Ajakan Mencoba Aplikasi TERATUR */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-[#1E293B] rounded-3xl p-8 sm:p-10 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl border border-slate-700">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="text-xl font-extrabold">Siap Menerapkan Sistem Ini di Outlet Anda?</h3>
              <p className="text-xs text-slate-300">Coba gratis aplikasi TERATUR POS selama 14 hari tanpa perlu kartu kredit.</p>
            </div>
            <Link
              to={ROUTES.AUTH.REGISTER}
              className="bg-[#84C163] hover:bg-[#72ad52] text-white font-extrabold text-xs sm:text-sm py-3.5 px-6 rounded-2xl transition shadow-lg shadow-[#84C163]/30 shrink-0 whitespace-nowrap"
            >
              Mulai Uji Coba Gratis
            </Link>
          </div>

          {/* Artikel Terkait */}
          <div className="space-y-6 pt-6">
            <h3 className="text-2xl font-black text-slate-900">Artikel Terkait Lainnya</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/blog/${rel.id}`}
                  className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md hover:border-[#84C163] transition flex gap-4 group"
                >
                  <img
                    src={rel.image}
                    alt={rel.title}
                    className="w-24 h-24 rounded-xl object-cover shrink-0 group-hover:scale-105 transition"
                  />
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold text-[#84C163] uppercase">{rel.category}</span>
                    <h4 className="text-sm font-extrabold text-slate-900 leading-snug group-hover:text-[#84C163] line-clamp-2">
                      {rel.title}
                    </h4>
                    <p className="text-[11px] text-slate-400">{rel.readTime}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

        </div>
      </article>
    </UsersLayout>
  );
};

export default BlogDetailPage;

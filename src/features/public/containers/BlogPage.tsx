import React, { useEffect } from "react";
import { PublicLayout } from "@/app/layouts/PublicLayout";
import { Seo } from "@/shared/ui/Seo";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/shared/constants/routes";
import { BLOG_POSTS } from "@/features/public/data/blogData";
import { BlogFeaturedPost } from "@/features/public/components/BlogFeaturedPost";
import { BlogPostCard } from "@/features/public/components/BlogPostCard";

export const BlogPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const [featuredPost, ...otherPosts] = BLOG_POSTS;

  return (
    <PublicLayout>
      <Seo
        title="Blog & Insight Bisnis F&B"
        description="Artikel praktis seputar manajemen kasir, efisiensi bahan baku, HPP, stok, dan strategi meningkatkan profitabilitas bisnis F&B."
        path={ROUTES.BLOG}
      />

      <section className="relative overflow-hidden bg-[#f7f6f5] pb-12 pt-[7.5rem] sm:pb-16 sm:pt-[8.5rem]">
        <div className="site-dot-grid pointer-events-none absolute inset-0 opacity-[0.35]" />
        <div className="public-container relative">
          <nav
            className="flex items-center gap-2 text-[0.72rem] font-medium text-[#737373]"
            aria-label="Breadcrumb"
          >
            <Link
              to={ROUTES.LANDING}
              className="transition-colors hover:text-[#006aff]"
            >
              Beranda
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-black/25" />
            <span className="text-[#030303]">Blog &amp; Insight</span>
          </nav>

          <div
            className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end"
            data-reveal="fade-up"
          >
            <div className="lg:col-span-8">
              <span className="public-eyebrow text-[#006aff]">
                Blog &amp; Insight Bisnis TERATUR
              </span>
              <h1 className="public-h1-page mt-4 max-w-4xl">
                Edukasi &amp; Tips Kelola Bisnis{" "}
                <span className="text-[#006aff]">F&amp;B Modern</span>
              </h1>
            </div>
            <p className="public-lead lg:col-span-4">
              Kumpulan artikel praktis seputar manajemen kasir, efisiensi bahan
              baku, dan strategi menaikkan profitabilitas usaha.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white pb-[clamp(4rem,7vw,7rem)] pt-10 sm:pt-14">
        <div className="public-container">
          <BlogFeaturedPost post={featuredPost} />

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-8 lg:grid-cols-3">
            {otherPosts.map((post, index) => (
              <BlogPostCard
                key={post.id}
                post={post}
                delay={(index % 3) * 80}
              />
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};

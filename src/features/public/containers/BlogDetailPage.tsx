import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { PublicLayout } from "@/app/layouts/PublicLayout";
import { Seo } from "@/shared/ui/Seo";
import { BLOG_POSTS } from "@/features/public/data/blogData";
import { ROUTES } from "@/shared/constants/routes";
import { BlogDetailNotFound } from "@/features/public/components/BlogDetailNotFound";
import { BlogDetailArticle } from "@/features/public/components/BlogDetailArticle";

export const BlogDetailPage: React.FC = () => {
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
      <PublicLayout>
        <Seo
          title="Artikel Tidak Ditemukan"
          description="Artikel yang Anda cari tidak tersedia atau telah dipindahkan."
          path={ROUTES.BLOG}
          noIndex
        />
        <BlogDetailNotFound />
      </PublicLayout>
    );
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 2);

  return (
    <PublicLayout>
      <Seo
        title={post.title}
        description={post.snippet}
        path={`${ROUTES.BLOG}/${post.id}`}
        image={post.image}
        type="article"
      />
      <BlogDetailArticle
        post={post}
        relatedPosts={relatedPosts}
        onBack={() => navigate(ROUTES.BLOG)}
      />
    </PublicLayout>
  );
};

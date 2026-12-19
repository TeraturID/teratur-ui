import React from "react";
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import { VideoTutorialPlayer } from "./VideoTutorialPlayer";

interface VideoTutorialSectionProps {
  showSectionHeader?: boolean;
  standalone?: boolean;
  className?: string;
}

export const VideoTutorialSection: React.FC<VideoTutorialSectionProps> = ({
  showSectionHeader = true,
  standalone = false,
  className = "",
}) => {
  return (
    <section
      id="video-tutorial-section"
      className={
        standalone
          ? `relative px-4 sm:px-8 lg:px-12 ${className}`
          : `public-section bg-white ${className}`
      }
      data-reveal="fade-up"
    >
      <div
        className={
          standalone ? "mx-auto w-full max-w-5xl" : "public-container"
        }
      >
        {showSectionHeader && (
          <div className="mx-auto mb-9 max-w-3xl text-center" data-reveal="fade-up">
            <span className="public-eyebrow text-[#006aff]">
              Video Tutorial
            </span>
            <h2 className="public-h2 mt-4">
              Pelajari Cara Kerja Teratur Lebih Mudah &amp; Interaktif
            </h2>
            <p className="public-lead mt-4">
              Mengatur keuangan dan pos dengan teratur.id
            </p>
          </div>
        )}

        <VideoTutorialPlayer />

        {!standalone && (
          <div className="mt-5 flex flex-col items-center justify-between gap-3 pt-1 text-[0.76rem] font-medium text-[#737373] sm:flex-row">
            <p className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#84c163]" />
              Tutorial diperbarui untuk Teratur versi 2.4 F&amp;B Edition
            </p>
            <Link
              to={ROUTES.TUTORIAL}
              className="site-link text-[#006aff] hover:text-[#0055cc]"
            >
              <span>Buka Halaman Panduan Lengkap</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

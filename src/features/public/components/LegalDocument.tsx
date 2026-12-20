import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";

export interface LegalSection {
  title: string;
  body: string;
}

interface LegalDocumentProps {
  icon: React.ElementType;
  badge: string;
  title: string;
  updatedText: string;
  intro: string;
  sections: LegalSection[];
  footerQuestion: string;
}

export const LegalDocument: React.FC<LegalDocumentProps> = ({
  icon: Icon,
  badge,
  title,
  updatedText,
  intro,
  sections,
  footerQuestion,
}) => {
  return (
    <>
      <header className="relative overflow-hidden border-b border-[#0A0A0A]/10 bg-[#F6F6F6] pb-12 pt-[7.5rem] sm:pb-16 sm:pt-[8.5rem]">
        <div className="site-dot-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="public-container relative">
          <nav
            className="flex items-center gap-2 text-[0.72rem] font-medium text-[#525252]"
            aria-label="Breadcrumb"
          >
            <Link
              to={ROUTES.LANDING}
              className="transition-colors hover:text-[#0066FF]"
            >
              Beranda
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#0A0A0A]/25" />
            <span className="text-[#0A0A0A]">{badge}</span>
          </nav>

          <div className="mt-8 max-w-3xl" data-reveal="fade-up">
            <span className="inline-flex items-center gap-2 public-eyebrow text-[#0066FF]">
              <Icon className="h-4 w-4" />
              {badge}
            </span>
            <h1 className="public-h1-page mt-4">{title}</h1>
            <p className="public-lead mt-5 max-w-2xl">{updatedText}</p>
          </div>
        </div>
      </header>

      <section className="bg-white pb-[clamp(4rem,7vw,7rem)] pt-10 sm:pt-14">
        <div className="public-container grid gap-8 lg:grid-cols-12 lg:gap-12">
          <aside className="hidden lg:col-span-4 lg:block">
            <nav className="sticky top-28 rounded-[1.5rem] border border-[#0A0A0A]/10 bg-[#F6F6F6] p-5">
              <p className="public-eyebrow text-[#525252]">Daftar Isi</p>
              <ol className="mt-4 space-y-1">
                {sections.map((section, index) => (
                  <li key={section.title}>
                    <a
                      href={`#legal-section-${index + 1}`}
                      className="block rounded-lg px-2.5 py-1.5 text-[0.74rem] leading-snug text-[#525252] transition-colors duration-200 hover:bg-white hover:text-[#0066FF]"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="lg:col-span-8">
            <div>
              <p className="border-b border-[#0A0A0A]/10 pb-8 text-[0.95rem] leading-[1.9] text-[#262626]">
                {intro}
              </p>

              {sections.map((section, index) => (
                <section
                  key={section.title}
                  id={`legal-section-${index + 1}`}
                  className="border-b border-[#0A0A0A]/10 py-7 sm:py-8"
                >
                  <h2 className="font-display text-[1.22rem] font-semibold tracking-[-0.02em] text-[#0A0A0A] sm:text-[1.32rem]">
                    {section.title}
                  </h2>
                  <p className="mt-3 text-[0.88rem] leading-[1.85] text-[#525252]">
                    {section.body}
                  </p>
                </section>
              ))}

              <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[1.4rem] bg-[#F6F6F6] p-5 sm:flex-row sm:items-center sm:p-6">
                <p className="text-[0.8rem] font-medium text-[#525252]">
                  {footerQuestion}
                </p>
                <Link
                  to={ROUTES.KONTAK}
                  className="btn-site btn-site-dark btn-site-sm shrink-0"
                >
                  Hubungi Tim Kami
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

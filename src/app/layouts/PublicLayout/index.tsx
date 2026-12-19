import React from "react";
import { useLocation } from "react-router-dom";
import { Navbar } from "@/app/layouts/components/Navbar";
import { Footer } from "@/app/layouts/components/Footer";
import { useScrollReveal } from "@/shared/hooks/useScrollReveal";

interface PublicLayoutProps {
  children: React.ReactNode;
}

export const PublicLayout: React.FC<PublicLayoutProps> = ({ children }) => {
  const { pathname } = useLocation();
  useScrollReveal(pathname);

  return (
    <div className="bg-slate-50/70 text-slate-800 antialiased selection:bg-[#84C163] selection:text-white overflow-x-hidden min-h-screen flex flex-col justify-between">
      <Navbar />
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-20 md:px-8 py-20 sm:py-20 lg:py-20">
        {children}
      </main>
      <Footer />
    </div>
  );
};

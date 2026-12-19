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
    <div className="public-site flex min-h-screen flex-col overflow-x-clip antialiased">
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
};

import React from "react";
import { NavbarMain, Footer } from "../../components";

interface ZenLandingLayoutProps {
  children: React.ReactNode;
}

const ZenLandingLayout: React.FC<ZenLandingLayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-surface overflow-x-hidden">
      <NavbarMain />
      <main className="flex-grow w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default ZenLandingLayout;

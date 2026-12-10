import React from "react";
import { NavbarMain, Footer } from "../../../components";

interface Props {
  children: React.ReactNode;
}

const UsersLayout: React.FC<Props> = ({ children }) => {
  return (
    <div className="bg-slate-50/70 text-slate-800 antialiased selection:bg-[#84C163] selection:text-white overflow-x-hidden min-h-screen flex flex-col justify-between">
      <NavbarMain />
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-20 md:px-8 py-20 sm:py-20 lg:py-20">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default UsersLayout;

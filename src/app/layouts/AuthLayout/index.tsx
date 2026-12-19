import React from "react";
import { Outlet } from "react-router-dom";
import { IloveTeraturBgAuth } from "@/shared/assets";

export const AuthLayout: React.FC = () => {
  return (
    <>
      <div className="lg:hidden min-h-screen bg-white">
        <Outlet />
      </div>

      <div
        className="hidden lg:flex min-h-screen flex-col"
        style={{
          backgroundImage: `url(${IloveTeraturBgAuth})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/20 pointer-events-none" />

        <main className="relative z-10 flex flex-grow items-center justify-center px-4 py-12">
          <Outlet />
        </main>

        <footer className="relative z-10 py-4 text-center text-xs text-white/60">
          © {new Date().getFullYear()} Teratur.ID — Hak cipta dilindungi undang-undang.
        </footer>
      </div>
    </>
  );
};

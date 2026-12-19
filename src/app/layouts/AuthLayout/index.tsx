import React from "react";
import { Outlet } from "react-router-dom";

export const AuthLayout: React.FC = () => (
  <div className="min-h-dvh bg-white font-body text-[#030303] antialiased">
    <Outlet />
  </div>
);

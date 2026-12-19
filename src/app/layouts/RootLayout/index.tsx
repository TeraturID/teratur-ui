import React from "react";
import { Outlet } from "react-router-dom";
import { ScrollManager } from "@/app/router/ScrollManager";

export const RootLayout: React.FC = () => (
  <>
    <ScrollManager />
    <Outlet />
  </>
);

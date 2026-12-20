import React from "react";
import { Menu } from "antd";
import Sider from "antd/es/layout/Sider";
import { useLocation, useNavigate } from "react-router-dom";
import {
  IloveTeraturCarousel,
  IloveTeraturLogo,
  IloveTeraturLogoDimensions,
} from "@/shared/assets";
import { menuKeyToRouteMap, routeToMenuKeyMap } from "./sidebarMaps";
import { SidebarStyles } from "./sidebarStyles";
import { sidebarMenuItems } from "./menuItems";
import { ROUTES } from "@/shared/constants/routes";
import { LogOutIcon } from "lucide-react";
import { LazyImage } from "@/shared/ui/LazyImage";
import { useAuth } from "@/features/auth/hooks/useAuth";

interface SidebarProps {
  collapsed: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      navigate(ROUTES.AUTH.LOGIN, { replace: true });
    }
  };

  const selectedKey =
    routeToMenuKeyMap[location.pathname] || "dashboard-statistik";

  const handleMenuSelect = ({ key }: { key: string }) => {
    const targetRoute = menuKeyToRouteMap[key];
    if (targetRoute) {
      navigate(targetRoute);
    }
  };

  return (
    <>
      <SidebarStyles />
      <Sider
        width={260}
        collapsedWidth={80}
        collapsed={collapsed}
        collapsible
        trigger={null}
        className="custom-sider-scrollbar"
        style={{
          background: "#FFFFFF",
          boxShadow: "1px 0 0 rgba(10, 10, 10, 0.05)",
          transition: "all 0.2s",
          height: "100vh",
          position: "sticky",
          top: 0,
          overflowY: "auto",
          overflowX: "hidden",
          zIndex: 100,
        }}
      >
        <div
          onClick={() => navigate(ROUTES.LANDING)}
          style={{
            height: collapsed ? 56 : 80,
            margin: collapsed ? "20px 12px" : "24px 20px 20px 20px",
            background: collapsed
              ? "transparent"
              : `url(${IloveTeraturCarousel}) center/cover no-repeat`,
            borderRadius: 12,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          {collapsed && (
            <LazyImage
              src={IloveTeraturLogo}
              alt="Teratur"
              width={IloveTeraturLogoDimensions.width}
              height={IloveTeraturLogoDimensions.height}
              loading="eager"
              fetchPriority="high"
              fallbackClassName="bg-[#F6F6F6]"
              fallbackLabel=""
              style={{ height: 32, width: 32, objectFit: "contain" }}
            />
          )}
        </div>

        <div style={{ padding: "0 4px" }}>
          <Menu
            mode="inline"
            selectedKeys={[selectedKey]}
            onClick={handleMenuSelect}
            style={{ background: "transparent", border: "none" }}
            items={sidebarMenuItems}
            theme="light"
          />
          <Menu
            mode="inline"
            style={{ background: "transparent", border: "none" }}
            theme="light"
            items={[
              {
                key: "menu-2",
                label: "Logout",
                icon: <LogOutIcon style={{ color: "#DC2626" }} size={18} />,
                onClick: () => {
                  void handleLogout();
                },
              },
            ]}
          />
        </div>

        {!collapsed && (
          <div
            style={{
              margin: "32px 16px 20px",
              padding: "12px",
              borderRadius: 12,
              background: "#F6F6F6",
              border: "1px solid #E2E2E2",
              textAlign: "center",
              fontSize: "11px",
              color: "#525252",
            }}
          >
            <div className="mb-2">
              <span style={{ fontWeight: 500, color: "#0066FF" }}>
                Teratur Pro
              </span>
              <br />
              <span style={{ fontSize: "10px" }}>Analytics & Laporan</span>
            </div>
          </div>
        )}
        <div className="pt-8" />
      </Sider>
    </>
  );
};

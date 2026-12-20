import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Grid, type MenuProps } from "antd";
import { Header } from "antd/es/layout/layout";
import { ROUTES } from "@/shared/constants/routes";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { HeaderLeft } from "./HeaderLeft";
import { HeaderRight } from "./HeaderRight";

const { useBreakpoint } = Grid;

interface HeaderBarProps {
  collapsed: boolean;
  toggleCollapsed: () => void;
  colorBgContainer?: string;
  unreadCount: number;
  onOpenNotifications: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  collapsed,
  toggleCollapsed,
  colorBgContainer = "#ffffff",
  unreadCount,
  onOpenNotifications,
}) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const screens = useBreakpoint();
  const isMobile = screens.md === false;

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleProfileMenuClick: MenuProps["onClick"] = ({ key }) => {
    switch (key) {
      case "profile":
        navigate(ROUTES.DASHBOARD.PROFILE);
        break;
      case "settings":
        navigate(ROUTES.DASHBOARD.PROFILE);
        break;
      case "logout":
        logout();
        navigate(ROUTES.AUTH.LOGIN);
        break;
      default:
        break;
    }
  };

  return (
    <Header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 999,
        padding: isMobile ? "0 12px" : "0 24px",
        background: colorBgContainer,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: isMobile ? 56 : 64,
        borderBottom: "1px solid #E2E2E2",
        boxShadow: "0 1px 2px 0 rgba(10, 10, 10, 0.02)",
        transition: "all 0.3s ease",
      }}
    >
      <HeaderLeft
        collapsed={collapsed}
        isMobile={isMobile}
        onToggleCollapsed={toggleCollapsed}
      />
      <HeaderRight
        isMobile={isMobile}
        unreadCount={unreadCount}
        isDarkMode={isDarkMode}
        userName={user?.fullName}
        onOpenNotifications={onOpenNotifications}
        onToggleTheme={toggleTheme}
        onProfileMenuClick={handleProfileMenuClick}
      />
    </Header>
  );
};

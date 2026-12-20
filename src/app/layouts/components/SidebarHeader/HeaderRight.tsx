import React from "react";
import {
  Avatar,
  Button,
  Dropdown,
  Tooltip,
  type MenuProps,
} from "antd";
import {
  DownOutlined,
  LogoutOutlined,
  MoonOutlined,
  SettingOutlined,
  SunOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { PwaInstallButton } from "@/shared/pwa";

const PROFILE_MENU_ITEMS: MenuProps["items"] = [
  { key: "profile", icon: <UserOutlined />, label: "Profil Saya" },
  { key: "settings", icon: <SettingOutlined />, label: "Pengaturan Akun" },
  { type: "divider" },
  {
    key: "logout",
    danger: true,
    icon: <LogoutOutlined />,
    label: <span className="font-medium">Keluar</span>,
  },
];

interface HeaderRightProps {
  isMobile: boolean;
  unreadCount: number;
  isDarkMode: boolean;
  userName?: string;
  onOpenNotifications: () => void;
  onToggleTheme: () => void;
  onProfileMenuClick: MenuProps["onClick"];
}

export const HeaderRight: React.FC<HeaderRightProps> = ({
  isMobile,
  unreadCount,
  isDarkMode,
  userName,
  onOpenNotifications,
  onToggleTheme,
  onProfileMenuClick,
}) => (
      <div style={{ display: "flex", alignItems: "center", gap: isMobile ? 8 : 12, flexShrink: 0 }}>
        <PwaInstallButton variant="icon" />
        <Tooltip title="Notifikasi" placement="bottom">
          <div style={{ position: "relative", display: "inline-flex" }}>
            <Button
              type="text"
              className="teratur-header-btn"
              onClick={onOpenNotifications}
              style={{
                fontSize: isMobile ? "14px" : "16px",
                width: isMobile ? 32 : 36,
                height: isMobile ? 32 : 36,
                color: "#525252",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                background: "#F6F6F6",
                position: "relative",
              }}
              icon={
                <svg
                  width={isMobile ? 15 : 17}
                  height={isMobile ? 15 : 17}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
              }
            />
            {unreadCount > 0 && (
              <span className="notif-badge">{unreadCount > 9 ? "9+" : unreadCount}</span>
            )}
          </div>
        </Tooltip>

        <Tooltip title={isDarkMode ? "Mode Terang" : "Mode Gelap"} placement="bottom">
          <Button
            type="text"
            className="teratur-header-btn"
            icon={isDarkMode ? <SunOutlined style={{ color: "#F59E0B" }} /> : <MoonOutlined />}
            onClick={onToggleTheme}
            style={{
              fontSize: isMobile ? "14px" : "16px",
              width: isMobile ? 32 : 36,
              height: isMobile ? 32 : 36,
              color: "#525252",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "50%",
              background: "#F6F6F6",
            }}
          />
        </Tooltip>

        <div style={{ height: 20, width: 1, background: "#E2E2E2" }} />

        <Dropdown
          menu={{ items: PROFILE_MENU_ITEMS, onClick: onProfileMenuClick }}
          placement="bottomRight"
          trigger={["click"]}
          overlayClassName="teratur-profile-menu"
          arrow={{ pointAtCenter: true }}
        >
          <div
            className={`
              flex items-center gap-1 cursor-pointer rounded-full transition-all duration-200 border bg-white group
              p-[2px] md:pr-2 
              border-[#E2E2E2] hover:border-[#0066FF] hover:bg-[#0066FF]/5
            `}
          >
            <Avatar
              size={isMobile ? 24 : 26}
              icon={<UserOutlined />}
              style={{
                background: "linear-gradient(135deg, #0066FF, #0052CC)",
                color: "#FFFFFF",
                border: "1px solid #FFFFFF",
                boxShadow: "0 1px 3px rgba(0, 102, 255, 0.15)",
              }}
            />
            {!isMobile && (
              <div className="flex items-center gap-1">
                <span className="text-[#0A0A0A] font-semibold text-xs transition-colors group-hover:text-[#0066FF]">
                  {userName || "Admin"}
                </span>
                <DownOutlined className="text-[8px] text-[#525252] transition-colors group-hover:text-[#0066FF]" />
              </div>
            )}
          </div>
        </Dropdown>
      </div>
);

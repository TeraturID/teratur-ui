import React, { useState } from "react";
import { HeaderBar } from "./HeaderBar";
import { NotificationPanel } from "./NotificationPanel";
import { SidebarHeaderStyles } from "./headerStyles";

interface SidebarHeaderProps {
  collapsed: boolean;
  toggleCollapsed: () => void;
  colorBgContainer?: string;
}

export const SidebarHeader: React.FC<SidebarHeaderProps> = ({
  collapsed,
  toggleCollapsed,
  colorBgContainer = "#ffffff",
}) => {
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  return (
    <>
      <SidebarHeaderStyles />
      <HeaderBar
        collapsed={collapsed}
        toggleCollapsed={toggleCollapsed}
        colorBgContainer={colorBgContainer}
        unreadCount={0}
        onOpenNotifications={() => setIsNotifOpen(true)}
      />
      {isNotifOpen && (
        <NotificationPanel onClose={() => setIsNotifOpen(false)} />
      )}
    </>
  );
};

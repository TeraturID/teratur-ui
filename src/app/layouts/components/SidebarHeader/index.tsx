import React, { useState } from "react";
import {
  DEFAULT_NOTIFICATIONS,
  type HeaderNotification,
} from "./notifications";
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
  const [notifications, setNotifications] =
    useState<HeaderNotification[]>(DEFAULT_NOTIFICATIONS);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markOneRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const clearAll = () => {
    setNotifications([]);
  };

  return (
    <>
      <SidebarHeaderStyles />
      <HeaderBar
        collapsed={collapsed}
        toggleCollapsed={toggleCollapsed}
        colorBgContainer={colorBgContainer}
        unreadCount={unreadCount}
        onOpenNotifications={() => setIsNotifOpen(true)}
      />
      {isNotifOpen && (
        <NotificationPanel
          notifications={notifications}
          unreadCount={unreadCount}
          onClose={() => setIsNotifOpen(false)}
          onMarkAllRead={markAllRead}
          onClearAll={clearAll}
          onMarkOneRead={markOneRead}
        />
      )}
    </>
  );
};

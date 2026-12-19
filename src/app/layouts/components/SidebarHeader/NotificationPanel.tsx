import React from "react";
import type { HeaderNotification } from "./notifications";
import { NotificationPanelHeader } from "./NotificationPanelHeader";
import { NotificationPanelActions } from "./NotificationPanelActions";
import { NotificationPanelList } from "./NotificationPanelList";
import { NotificationPanelFooter } from "./NotificationPanelFooter";

interface NotificationPanelProps {
  notifications: HeaderNotification[];
  unreadCount: number;
  onClose: () => void;
  onMarkAllRead: () => void;
  onClearAll: () => void;
  onMarkOneRead: (id: number) => void;
}

export const NotificationPanel: React.FC<NotificationPanelProps> = ({
  notifications,
  unreadCount,
  onClose,
  onMarkAllRead,
  onClearAll,
  onMarkOneRead,
}) => {
  return (
    <>
      <div className="notif-overlay" onClick={onClose} />

      <div className="notif-panel">
        <NotificationPanelHeader unreadCount={unreadCount} onClose={onClose} />

        {notifications.length > 0 && (
          <NotificationPanelActions
            onMarkAllRead={onMarkAllRead}
            onClearAll={onClearAll}
          />
        )}

        <NotificationPanelList
          notifications={notifications}
          onMarkOneRead={onMarkOneRead}
        />

        <NotificationPanelFooter onClose={onClose} />
      </div>
    </>
  );
};

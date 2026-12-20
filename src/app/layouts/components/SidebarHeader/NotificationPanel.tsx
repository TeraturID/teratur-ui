import React from "react";
import { NotificationPanelHeader } from "./NotificationPanelHeader";
import { NotificationPanelEmpty } from "./NotificationPanelEmpty";

interface NotificationPanelProps {
  onClose: () => void;
}

export const NotificationPanel: React.FC<NotificationPanelProps> = ({
  onClose,
}) => {
  return (
    <>
      <div className="notif-overlay" onClick={onClose} />

      <div className="notif-panel">
        <NotificationPanelHeader unreadCount={0} onClose={onClose} />
        <NotificationPanelEmpty />
      </div>
    </>
  );
};

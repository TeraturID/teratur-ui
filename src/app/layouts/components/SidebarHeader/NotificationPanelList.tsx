import React from "react";
import {
  NOTIFICATION_GROUPS,
  type HeaderNotification,
} from "./notifications";
import { getNotifIcon } from "./notificationIcons";
import { NotificationPanelEmpty } from "./NotificationPanelEmpty";

interface NotificationPanelListProps {
  notifications: HeaderNotification[];
  onMarkOneRead: (id: number) => void;
}

export const NotificationPanelList: React.FC<NotificationPanelListProps> = ({
  notifications,
  onMarkOneRead,
}) => {
  return (
    <div style={{ overflowY: "auto", flex: 1 }}>
      {notifications.length === 0 ? (
        <NotificationPanelEmpty />
      ) : (
NOTIFICATION_GROUPS.map((group, idx) => {
              const items = notifications.filter((n) => n.type === group.type);
              if (items.length === 0) return null;
              return (
                <React.Fragment key={group.type}>
                  <div
                    style={{
                      padding: "10px 20px 6px",
                      fontSize: 11,
                      fontWeight: 700,
                      color: group.color,
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      background: group.bg,
                      borderBottom: `1px solid ${group.border}`,
                      borderTop: idx === 0 ? "none" : "1px solid #F1F5F9",
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={group.color} strokeWidth="2.5">
                      <path d={group.iconPath} />
                    </svg>
                    {group.label}
                  </div>
                  {items.map((n) => (
                    <div
                      key={n.id}
                      className={`notif-item ${!n.read ? "unread" : ""}`}
                      onClick={() => onMarkOneRead(n.id)}
                    >
                      {getNotifIcon(n.type)}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: n.read ? 500 : 700, fontSize: 13, color: "#1E293B", marginBottom: 3 }}>
                          {n.title}
                        </div>
                        <div style={{ fontSize: 12, color: "#64748B", lineHeight: 1.5, marginBottom: 4 }}>
                          {n.message}
                        </div>
                        <div style={{ fontSize: 11, color: "#94A3B8" }}>{n.time}</div>
                      </div>
                      {!n.read && <div className="notif-dot" style={{ background: group.dot }} />}
                    </div>
                  ))}
                </React.Fragment>
              );
            })
      )}
    </div>
  );
};

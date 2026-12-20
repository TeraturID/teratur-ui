import React from "react";

export const NotificationPanelEmpty: React.FC = () => (
<div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: "100%",
                gap: 12,
                padding: 40,
                color: "#525252",
              }}
            >
              <svg
                width="52"
                height="52"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#E2E2E2"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontWeight: 600, color: "#525252", marginBottom: 4 }}>
                  Tidak ada notifikasi
                </div>
                <div style={{ fontSize: 13 }}>Semua notifikasi sudah bersih</div>
              </div>
            </div>
);

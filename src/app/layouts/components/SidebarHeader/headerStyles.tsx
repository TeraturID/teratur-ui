import React from "react";

export const SidebarHeaderStyles: React.FC = () => (
  <style>{`
    .teratur-header-btn {
      transition: color 0.2s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.2s cubic-bezier(0.22, 1, 0.36, 1), scale 0.2s cubic-bezier(0.22, 1, 0.36, 1) !important;
    }
    .teratur-header-btn:active {
      scale: 0.96;
    }
    .teratur-header-btn:hover {
      color: #0066FF !important;
      background-color: rgba(0, 102, 255, 0.08) !important;
    }
    .teratur-profile-menu .ant-dropdown-menu {
      padding: 6px !important;
      border-radius: 12px !important;
      box-shadow: 0 10px 25px rgba(10, 10, 10,0.08) !important;
      transform-origin: top right;
      animation: headerPopIn 0.2s cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    @keyframes headerPopIn {
      from { opacity: 0; transform: translateY(-6px) scale(0.97); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .teratur-profile-menu .ant-dropdown-menu-item {
      border-radius: 6px !important;
      padding: 6px 12px !important;
      color: #525252 !important;
    }
    .teratur-profile-menu .ant-dropdown-menu-item:hover:not(.ant-dropdown-menu-item-danger) {
      background-color: #F6F6F6 !important;
      color: #0A0A0A !important;
    }
    .teratur-profile-menu .ant-dropdown-menu-item:hover:not(.ant-dropdown-menu-item-danger) .anticon {
      color: #0066FF !important;
    }
    .notif-overlay {
      position: fixed;
      inset: 0;
      z-index: 1200;
      background: rgba(10, 10, 10,0.25);
      backdrop-filter: blur(2px);
      animation: fadeInOverlay 0.18s cubic-bezier(0.22, 1, 0.36, 1);
    }
    @keyframes fadeInOverlay {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    .notif-panel {
      position: fixed;
      top: 0;
      right: 0;
      height: 100vh;
      width: 380px;
      max-width: 100vw;
      background: #FFFFFF;
      z-index: 1300;
      box-shadow: -8px 0 32px rgba(10, 10, 10,0.12);
      display: flex;
      flex-direction: column;
      animation: slideInPanel 0.28s cubic-bezier(0.22, 1, 0.36, 1);
    }
    @media (max-width: 480px) {
      .notif-panel { width: 100vw; }
    }
    @keyframes slideInPanel {
      from { transform: translate3d(100%, 0, 0); opacity: 0.5; }
      to { transform: translate3d(0, 0, 0); opacity: 1; }
    }
    .notif-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 14px 20px;
      border-bottom: 1px solid #F6F6F6;
      cursor: pointer;
      transition: background 0.2s cubic-bezier(0.22, 1, 0.36, 1);
      position: relative;
    }
    .notif-item:hover { background: #F6F6F6; }
    .notif-item.unread { background: #EBF3FF; }
    .notif-item.unread::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 3px;
      background: linear-gradient(180deg, #0066FF, #0052CC);
      border-radius: 0 2px 2px 0;
    }
    .notif-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #0066FF;
      flex-shrink: 0;
      margin-top: 6px;
    }
    .notif-badge {
      position: absolute;
      top: -4px;
      right: -4px;
      min-width: 18px;
      height: 18px;
      border-radius: 9px;
      background: #EF4444;
      color: #FFFFFF;
      font-size: 10px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 4px;
      border: 2px solid #FFFFFF;
      line-height: 1;
    }
  `}</style>
);

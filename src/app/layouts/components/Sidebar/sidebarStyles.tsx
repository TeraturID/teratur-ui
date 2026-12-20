import React from "react";

export const SidebarStyles: React.FC = () => (
  <style>{`
    .ant-menu-inline { border-right: none !important; }
    .ant-menu-item-group-title {
      font-size: 11px !important;
      font-weight: 600 !important;
      letter-spacing: 0.8px;
      color: #525252 !important;
      padding: 12px 16px 6px 20px !important;
      margin-top: 8px;
      text-transform: uppercase;
      background: transparent !important;
    }
    .ant-menu-item-group:first-child .ant-menu-item-group-title {
      margin-top: 0;
      padding-top: 8px;
    }
    .ant-menu-item,
    .ant-menu-submenu-title {
      font-size: 13px !important;
      font-weight: 450;
      color: #0A0A0A !important;
      margin: 2px 12px !important;
      width: calc(100% - 24px) !important;
      border-radius: 8px !important;
      padding: 0 16px !important;
      height: 40px !important;
      line-height: 40px !important;
      transition: all 0.2s ease;
    }
    .ant-menu-item .anticon,
    .ant-menu-item .lucide {
      font-size: 16px;
      color: #525252 !important;
      transition: color 0.2s ease;
    }
    .ant-menu-item:hover {
      background-color: #EBF3FF !important;
      color: #0A0A0A !important;
    }
    .ant-menu-item:hover .anticon,
    .ant-menu-item:hover .lucide { color: #0066FF !important; }
    .ant-menu-item-selected {
      background: #EBF3FF !important;
      color: #0066FF !important;
      font-weight: 500;
      border-left: 2px solid #0066FF !important;
      border-radius: 8px !important;
    }
    .ant-menu-item-selected .anticon,
    .ant-menu-item-selected .lucide { color: #0066FF !important; }
    .ant-menu-item:active { background-color: #EBF3FF !important; }
    .custom-sider-scrollbar::-webkit-scrollbar { width: 4px; }
    .custom-sider-scrollbar::-webkit-scrollbar-track { background: #F6F6F6; }
    .custom-sider-scrollbar::-webkit-scrollbar-thumb { background: #E2E2E2; border-radius: 20px; }
    .custom-sider-scrollbar:hover::-webkit-scrollbar-thumb { background: #A3A3A3; }
  `}</style>
);

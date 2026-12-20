import type { ThemeConfig } from 'antd';

export const themeConfig: ThemeConfig = {
  token: {
    colorPrimary: '#0066FF',
    colorInfo: '#0066FF',
    colorSuccess: '#1D7F0E',
    colorWarning: '#D97706',
    colorError: '#DC2626',
    colorTextBase: '#0A0A0A',
    borderRadius: 6,
    fontFamily: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    motion: true,
    motionUnit: 0.1,
    motionBase: 0,
    motionEaseOut: 'cubic-bezier(0.22, 1, 0.36, 1)',
    motionEaseInOut: 'cubic-bezier(0.22, 1, 0.36, 1)',
  },
  components: {
    Button: {
      colorPrimary: '#0066FF',
      colorPrimaryHover: '#0052CC',
      colorLink: '#0066FF',
      colorLinkHover: '#0052CC',
    },
    Input: {
      colorPrimary: '#0066FF',
      controlOutline: 'rgba(0, 102, 255, 0.12)',
    },
    Select: {
      colorPrimary: '#0066FF',
      controlOutline: 'rgba(0, 102, 255, 0.12)',
    },
    Card: {
      headerHeight: 48,
    },
  },
};

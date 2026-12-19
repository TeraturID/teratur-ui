import type { ThemeConfig } from 'antd';

export const themeConfig: ThemeConfig = {
  token: {
    colorPrimary: '#84C163',
    colorInfo: '#337DBC',
    colorSuccess: '#97D06F',
    colorWarning: '#63B7B0',
    colorError: '#ff4d4f',
    colorTextBase: '#000000',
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
      colorPrimary: '#84C163',
      colorPrimaryHover: '#97D06F',
      colorLink: '#337DBC',
      colorLinkHover: '#4A9AD9',
    },
    Input: {
      colorPrimary: '#84C163',
      controlOutline: 'rgba(132, 193, 99, 0.1)',
    },
    Select: {
      colorPrimary: '#84C163',
      controlOutline: 'rgba(132, 193, 99, 0.1)',
    },
    Card: {
      headerHeight: 48,
    },
  },
};

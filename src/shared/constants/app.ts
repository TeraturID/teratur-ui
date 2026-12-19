export const CONSTANTS = {
  API_URL:
    import.meta.env.VITE_API_URL ||
    import.meta.env.VITE_API_URL_PRODUCTION ||
    import.meta.env.VITE_API_URL_LOCAL ||
    "http://localhost:3000/api",
  TIMEZONE: "Asia/Makassar",
  APP_NAME: "Teratur.id",
};


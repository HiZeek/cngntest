export const API_BASE_URL =
  typeof window !== "undefined" &&
  (window.location.hostname === "cngn.co" ||
    window.location.hostname === "www.cngn.co")
    ? "https://explorer.api.cngn.co/v2"
    : `${process.env.NEXT_PUBLIC_BASE_URL}/v2`;

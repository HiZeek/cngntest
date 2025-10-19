export const API_URL =
  typeof window !== "undefined" &&
  (window.location.hostname === "cngn.co" ||
    window.location.hostname === "www.cngn.co")
    ? "https://api.cngn.co/api"
    : `${process.env.NEXT_PUBLIC_API_URL}`;

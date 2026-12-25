import type { MetadataRoute } from "next";

/** Name and icon used when the site is added to a phone's home screen. It still opens in the browser. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Code Prep",
    short_name: "Code Prep",
    start_url: "/",
    display: "browser",
    icons: [
      { src: "/app-icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/app-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}

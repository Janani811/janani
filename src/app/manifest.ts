import type { MetadataRoute } from "next";

import { profile } from "../constants/constants";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name}, ${profile.role}`,
    short_name: profile.name,
    start_url: "/",
    display: "browser",
    background_color: "#0a042a",
    theme_color: "#0a042a",
    icons: [
      { src: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}

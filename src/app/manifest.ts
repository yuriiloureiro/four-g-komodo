import type { MetadataRoute } from "next";

// Gera /manifest.webmanifest
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FOUR-G Home Stay & Komodo Tour",
    short_name: "FOUR-G",
    description: "Home stay and boat trips in Labuan Bajo, Flores, Indonesia.",
    start_url: "/",
    display: "browser",
    background_color: "#FBF7EE",
    theme_color: "#0F2F33",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}

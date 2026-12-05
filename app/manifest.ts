import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Soumyajit Khan | Full Stack Developer & AI Engineer in Kolkata",
    short_name: "Soumyajit Khan",
    description:
      "Portfolio of Soumyajit Khan, a Kolkata-based Full Stack Developer and AI Engineer.",
    start_url: "/",
    display: "standalone",
    background_color: "#15120f",
    theme_color: "#1a1714",
    icons: [{ src: "/favicon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}

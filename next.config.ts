import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain HTML/CSS/JS in out/, so any static host (GitHub Pages included) can serve it.
  output: "export",
  // Set only when the site lives in a subfolder, e.g. /Jeeparubabychance on GitHub Pages.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
};

export default nextConfig;

import type { NextConfig } from "next";

// Images uploaded through the CMS are served from its media URL (Cloudflare R2 or the CMS itself).
// Set CMS_MEDIA_URL at build time, e.g. https://media.gr-tech.id
const media = process.env.CMS_MEDIA_URL ? new URL(process.env.CMS_MEDIA_URL) : null;

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: media
      ? [{ protocol: media.protocol.replace(":", "") as "http" | "https", hostname: media.hostname, port: media.port, pathname: `${media.pathname.replace(/\/$/, "")}/**` }]
      : [],
  },
};

export default nextConfig;

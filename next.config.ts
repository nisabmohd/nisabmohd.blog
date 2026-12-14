import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A stray lockfile in a parent folder makes Next guess the wrong workspace root.
  turbopack: { root: __dirname },
  // App screenshots come straight from the apps' repos (their store listings).
  images: {
    remotePatterns: [{ protocol: "https", hostname: "raw.githubusercontent.com", pathname: "/nisabmohd/**" }],
  },
  // Renamed apps: their old pages (store listings and the apps' own links pointed at them) go to the new ones.
  // Asusual was called Weft until November 2026.
  async redirects() {
    return [
      { source: "/weft", destination: "/asusual", permanent: true },
      { source: "/weft/privacy", destination: "/asusual/privacy", permanent: true },
      // Unspent was called Burrow until December 2026.
      { source: "/burrow", destination: "/unspent", permanent: true },
      { source: "/burrow/privacy", destination: "/unspent/privacy", permanent: true },
    ];
  },
  experimental: {
    agentUpgrade: "security",
  },
};

export default nextConfig;

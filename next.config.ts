import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  // Temporarily restrict sections reserved for future development.
  async redirects() {
    return [
      {
        source: "/build/:path*",
        destination: "/about",
        permanent: false,
      },
      {
        source: "/connect/:path*",
        destination: "/about",
        permanent: false,
      },
      {
        source: "/showcase/:path*",
        destination: "/about",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
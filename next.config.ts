import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentUpgrade: "security",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "X-Robots-Tag",
            value: "index, follow",
          },
          {
            key: "Content-Security-Policy",
            value: "default-src 'self'; img-src 'self' https://images.unsplash.com data:; script-src 'self' https://api.instapay.com; frame-src 'self' https://api.instapay.com; object-src 'self'; frame-ancestors 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; connect-src 'self' https://api.instapay.com",
          },
        ],
      },
    ];
  },
};

export default nextConfig;

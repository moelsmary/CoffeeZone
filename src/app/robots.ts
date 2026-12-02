import type { MetadataRoute } from "next";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://coffee-zone-bonyan2.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "OAI-SearchBot",
          "Google-Extended",
          "CCBot",
          "anthropic-ai",
          "ClaudeBot",
          "Claude-Web",
          "PerplexityBot",
          "Bytespider",
          "Amazonbot",
          "Applebot-Extended",
          "meta-externalagent",
        ],
        disallow: ["/"],
      },
      {
        userAgent: ["Googlebot", "Mediapartners-Google", "AdsBot-Google"],
        allow: "/",
        disallow: ["/api/", "/mgmt-cf2026"],
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/mgmt-cf2026"],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}

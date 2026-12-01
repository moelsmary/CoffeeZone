import type { MetadataRoute } from "next";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://coffee-zone-lnw4lxlaj-bonyan2.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/mgmt-cf2026"],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}

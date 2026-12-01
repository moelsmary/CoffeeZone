import type { MetadataRoute } from "next";
import { ALL_HOTEL_ARTICLES } from "@/data/hotelCatalog";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://coffee-zone-lnw4lxlaj-bonyan2.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const articleRoutes: MetadataRoute.Sitemap = ALL_HOTEL_ARTICLES.map(
    (article) => ({
      url: `${BASE_URL}/articles/${article.id}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: article.featured ? 0.9 : 0.8,
    })
  );

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    ...articleRoutes,
  ];
}

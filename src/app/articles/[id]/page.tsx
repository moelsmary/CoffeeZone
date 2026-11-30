import { notFound } from "next/navigation";
import {
  ALL_HOTEL_ARTICLES,
  getArticleById,
  getRelatedArticles,
} from "@/data/hotelCatalog";
import ArticleDetailClient from "./ArticleDetailClient";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return ALL_HOTEL_ARTICLES.map((article) => ({
    id: article.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const article = getArticleById(id);

  if (!article) {
    return {
      title: "المقال غير موجود - منصة Infinity Mall",
    };
  }

  return {
    title: `${article.title} | Infinity Mall`,
    description: article.summary,
    openGraph: {
      title: article.title,
      description: article.summary,
      images: [{ url: article.image }],
    },
  };
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const { id } = await params;
  const article = getArticleById(id);

  if (!article) {
    notFound();
  }

  const related = getRelatedArticles(article.id, article.category, 3);

  return <ArticleDetailClient article={article} related={related} />;
}

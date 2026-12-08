import type { Metadata } from "next";
import { SITE, absoluteUrl } from "@/lib/site";

export interface PageMeta {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  noIndex?: boolean;
}

/**
 * Generates uniform OpenGraph, Twitter, and canonical metadata with WhatsApp-compatible PNG cards.
 */
export function buildMetadata({ title, description, path, ogTitle, noIndex }: PageMeta): Metadata {
  const url = absoluteUrl(path);
  const cardTitle = ogTitle ?? title;
  const ogImageUrl = `/og.png?title=${encodeURIComponent(cardTitle)}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: SITE.name,
      title: `${cardTitle} | ${SITE.name}`,
      description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          type: "image/png",
          alt: `${cardTitle} | ${SITE.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${cardTitle} | ${SITE.name}`,
      description,
      images: [ogImageUrl],
      creator: "@pyrexxai",
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
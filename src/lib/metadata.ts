import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
}

export function createPageMetadata({
  title,
  description,
  path,
}: PageMetadataOptions): Metadata {
  const socialTitle = `${title} — Johnathan Jia`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: new URL(path, siteConfig.url),
      title: socialTitle,
      description,
      siteName: "Johnathan Jia",
      locale: "en_US",
    },
    twitter: {
      card: "summary",
      title: socialTitle,
      description,
    },
  };
}

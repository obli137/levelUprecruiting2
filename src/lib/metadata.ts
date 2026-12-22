import type { Metadata } from "next";
import type { HomeContent } from "@/content/types";
import { siteUrl } from "./site";

export function homeMetadata({ locale, meta }: HomeContent): Metadata {
  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: locale === "en" ? "/" : "/es",
      languages: { en: "/", es: "/es" },
    },
  };
}

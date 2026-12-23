import type { Metadata } from "next";
import type { Post } from "@/content/blog/types";
import type { HomeContent, Locale } from "@/content/types";
import { aboutPath, blogPath, homePath, postPath } from "./blog";
import { siteUrl } from "./site";

function pageMetadata(
  locale: Locale,
  paths: Record<Locale, string>,
  title: string,
  description: string,
): Metadata {
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: { canonical: paths[locale], languages: paths },
  };
}

export function homeMetadata({ locale, meta }: HomeContent): Metadata {
  return pageMetadata(
    locale,
    { en: homePath("en"), es: homePath("es") },
    meta.title,
    meta.description,
  );
}

export function aboutMetadata({ locale, aboutPage }: HomeContent): Metadata {
  return pageMetadata(
    locale,
    { en: aboutPath("en"), es: aboutPath("es") },
    `${aboutPage.metaTitle} — levelUp`,
    aboutPage.lead,
  );
}

export function blogMetadata({ locale, blog }: HomeContent): Metadata {
  return pageMetadata(
    locale,
    { en: blogPath("en"), es: blogPath("es") },
    `${blog.eyebrow} — levelUp`,
    blog.lead,
  );
}

export function postMetadata({ locale }: HomeContent, post: Post): Metadata {
  const { title, excerpt } = post[locale];
  return {
    ...pageMetadata(
      locale,
      { en: postPath("en", post.en.slug), es: postPath("es", post.es.slug) },
      `${title} — levelUp`,
      excerpt,
    ),
    openGraph: { type: "article", title, description: excerpt, publishedTime: post.date },
  };
}

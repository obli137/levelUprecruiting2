import type { Metadata } from "next";
import type { Post } from "@/content/blog/types";
import type { ProgramId } from "@/content/consulting/types";
import type { Role } from "@/content/talentdex/types";
import type { HomeContent, Locale } from "@/content/types";
import { aboutPath, blogPath, homePath, postPath } from "./blog";
import { consultingPath, programPath } from "./consulting";
import { siteUrl } from "./site";
import { rolePath, talentDexPath } from "./talentdex";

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

export function consultingMetadata({ locale, consulting }: HomeContent): Metadata {
  return pageMetadata(
    locale,
    { en: consultingPath("en"), es: consultingPath("es") },
    `${consulting.metaTitle} — levelUp`,
    consulting.description,
  );
}

export function programMetadata({ locale, consulting }: HomeContent, id: ProgramId): Metadata {
  const { name, description } = consulting.programs[id];
  return pageMetadata(
    locale,
    { en: programPath("en", id), es: programPath("es", id) },
    `${name} — levelUp`,
    description,
  );
}

export function talentDexMetadata({ locale, talentDex }: HomeContent): Metadata {
  return pageMetadata(
    locale,
    { en: talentDexPath("en"), es: talentDexPath("es") },
    `${talentDex.title}: ${talentDex.eyebrow.toLowerCase()} — levelUp`,
    talentDex.description,
  );
}

export function roleMetadata({ locale, talentDex }: HomeContent, { id, name }: Role): Metadata {
  return pageMetadata(
    locale,
    { en: rolePath("en", id), es: rolePath("es", id) },
    `${name} — TalentDex — levelUp`,
    talentDex.roles[id].summary,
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

import { posts } from "@/content/blog";
import type { Locale } from "@/content/types";

export const homePath = (locale: Locale) => (locale === "en" ? "/" : "/es");
export const aboutPath = (locale: Locale) => (locale === "en" ? "/about" : "/es/about");
export const blogPath = (locale: Locale) => (locale === "en" ? "/blog" : "/es/blog");
export const postPath = (locale: Locale, slug: string) => `${blogPath(locale)}/${slug}`;

export const findPost = (locale: Locale, slug: string) =>
  posts.find((post) => post[locale].slug === slug);

export const postParams = (locale: Locale) => posts.map((post) => ({ slug: post[locale].slug }));

export const formatDate = (date: string, locale: Locale) =>
  new Intl.DateTimeFormat(locale === "en" ? "en-US" : "es-AR", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(date));

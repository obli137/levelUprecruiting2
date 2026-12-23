import type { Locale } from "../types";

/** Filters on the blog page, in this order. Their names are in `blog.topics` (en.ts, es.ts). */
export const topics = ["ai", "process", "interviews", "roles"] as const;
export type Topic = (typeof topics)[number];

export type PostText = {
  /** URL segment, in the language of the post. Do not change it once published. */
  slug: string;
  title: string;
  excerpt: string;
  /** Markdown, without the title. Sections start at `##`. */
  body: string;
};

/** Every post needs both languages, so a missing translation fails the build. */
export type Post = {
  date: `${number}-${number}-${number}`;
  /** Flat illustration, 1200×630, on the `bg` color. Decorative, so it has no alt text. */
  cover: `/img/blog/${string}`;
  topics: [Topic, ...Topic[]];
} & Record<Locale, PostText>;

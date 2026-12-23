import type { Locale } from "../types";

/** A plain string is a paragraph. */
export type Block = string | { heading: string } | { list: string[] };

export type PostText = {
  /** URL segment, in the language of the post. Do not change it once published. */
  slug: string;
  title: string;
  excerpt: string;
  body: Block[];
};

/** Every post needs both languages, so a missing translation fails the build. */
export type Post = { date: `${number}-${number}-${number}` } & Record<Locale, PostText>;

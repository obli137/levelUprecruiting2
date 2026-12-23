import type { Post } from "../types";
import en from "./en.md";
import es from "./es.md";

export const aiFluency: Post = {
  date: "2026-04-20",
  cover: "/img/blog/ai-fluency.svg",
  topics: ["ai"],
  en: {
    slug: "ai-fluency-in-recruiting",
    title: "AI Fluency in recruiting",
    excerpt:
      "Working with AI without becoming dependent on it: what to delegate, how to ask, what to question and what to answer for.",
    body: en,
  },
  es: {
    slug: "ai-fluency-en-recruiting",
    title: "AI Fluency en Recruiting",
    excerpt:
      "Trabajar con IA sin volverse dependiente de ella: qué delegar, cómo pedir, qué cuestionar y de qué hacerse cargo.",
    body: es,
  },
};

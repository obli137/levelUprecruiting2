import type { Post } from "../types";
import en from "./en.md";
import es from "./es.md";

export const timeToHire: Post = {
  date: "2026-06-24",
  cover: "/img/blog/time-to-hire.svg",
  topics: ["process"],
  en: {
    slug: "the-false-problem-of-time-to-hire",
    title: "The false problem of Time-to-Hire",
    excerpt:
      "Cutting days doesn't always mean hiring better. What the average hides and what to measure at each stage.",
    body: en,
  },
  es: {
    slug: "el-falso-problema-del-time-to-hire",
    title: "El falso problema del Time-to-Hire",
    excerpt:
      "Bajar días no siempre es contratar mejor. Qué esconde el promedio y qué conviene medir en cada etapa.",
    body: es,
  },
};

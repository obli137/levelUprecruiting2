import type { Post } from "../types";
import en from "./en.md";
import es from "./es.md";

export const choosingAnAts: Post = {
  date: "2026-05-05",
  cover: "/img/blog/choosing-an-ats.svg",
  topics: ["process"],
  en: {
    slug: "how-to-choose-an-ats",
    title: "How to choose an ATS",
    excerpt:
      "A badly chosen ATS only formalizes the chaos. What to define before comparing tools and what to test before you sign.",
    body: en,
  },
  es: {
    slug: "como-elegir-un-ats",
    title: "Cómo elegir un ATS",
    excerpt:
      "Un ATS mal elegido solo formaliza el caos. Qué definir antes de comparar herramientas y qué probar antes de firmar.",
    body: es,
  },
};

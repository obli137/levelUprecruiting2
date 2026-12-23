import type { Post } from "../types";
import en from "./en.md";
import es from "./es.md";

export const hiringFeasibility: Post = {
  date: "2026-04-23",
  cover: "/img/blog/hiring-feasibility.svg",
  topics: ["roles", "process"],
  en: {
    slug: "hiring-feasibility",
    title: "On hiring feasibility in recruiting",
    excerpt:
      "Can this role be filled in this time and under these conditions? The variables for answering with analysis, not optimism.",
    body: en,
  },
  es: {
    slug: "factibilidad-de-hire",
    title: "Sobre la Factibilidad de Hire en Recruiting",
    excerpt:
      "¿Se puede cubrir este rol en este tiempo y con estas condiciones? Las variables para responder con análisis y no con optimismo.",
    body: es,
  },
};

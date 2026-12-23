import type { Post } from "../types";
import en from "./en.md";
import es from "./es.md";

export const recruitingAgencies: Post = {
  date: "2026-12-10",
  cover: "/img/blog/recruiting-agencies.svg",
  topics: ["roles"],
  en: {
    slug: "when-to-hire-a-recruiting-agency",
    title: "Recruiting agencies: when to hire one",
    excerpt:
      "An agency makes hiring more expensive. Three scenarios where that cost pays for itself, and three where it doesn't.",
    body: en,
  },
  es: {
    slug: "agencias-de-recruiting",
    title: "Agencias de Recruiting: cuándo contratarlas",
    excerpt:
      "Una agencia encarece la contratación. Tres escenarios en los que ese costo se paga solo, y tres en los que no.",
    body: es,
  },
};

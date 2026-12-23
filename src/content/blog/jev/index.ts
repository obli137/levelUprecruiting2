import type { Post } from "../types";
import en from "./en.md";
import es from "./es.md";

export const jev: Post = {
  date: "2026-09-21",
  cover: "/img/blog/jev.svg",
  topics: ["ai"],
  en: {
    slug: "jev-ai-model-in-recruiting",
    title: "Jev: the new AI model. Where it will change recruiting and where it won't",
    excerpt:
      "A model that doesn't write: it answers closed questions and says how sure it is. What changes for those of us who recruit.",
    body: en,
  },
  es: {
    slug: "jev-modelo-de-ia-en-reclutamiento",
    title: "Jev: el nuevo modelo de IA. Dónde va a cambiar el reclutamiento y dónde no",
    excerpt:
      "Un modelo que no escribe: responde preguntas cerradas y dice qué tan seguro está. Qué cambia para quienes reclutamos.",
    body: es,
  },
};

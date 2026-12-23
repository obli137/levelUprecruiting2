import type { Post } from "../types";
import en from "./en.md";
import es from "./es.md";

export const stepZero: Post = {
  date: "2026-04-16",
  cover: "/img/blog/step-zero.svg",
  topics: ["ai", "process"],
  en: {
    slug: "ai-in-recruiting-step-0",
    title: "AI in recruiting: step 0",
    excerpt:
      "If the process is disorganized, AI amplifies it. What to put in order before choosing a tool, with a 7-day checklist.",
    body: en,
  },
  es: {
    slug: "ia-en-recruiting-el-paso-0",
    title: "IA en Recruiting: el paso 0",
    excerpt:
      "Si el proceso está desordenado, la IA lo amplifica. Qué ordenar antes de elegir una herramienta, con un checklist de 7 días.",
    body: es,
  },
};

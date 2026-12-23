import type { Post } from "../types";
import en from "./en.md";
import es from "./es.md";

export const aiInterviewers: Post = {
  date: "2026-08-21",
  cover: "/img/blog/ai-interviewers.svg",
  topics: ["ai", "interviews"],
  en: {
    slug: "ai-interviewers",
    title: "AI interviewers: 10 tips for adding them without losing the candidate",
    excerpt:
      "When an automated interview adds value, who should get one, and what has to stay in human hands.",
    body: en,
  },
  es: {
    slug: "entrevistadores-ai",
    title: "Entrevistadores AI: 10 Consejos para incorporarlos sin perder al candidato",
    excerpt:
      "Cuándo suma una entrevista automatizada, a quién conviene enviarla y qué tiene que seguir en manos de una persona.",
    body: es,
  },
};

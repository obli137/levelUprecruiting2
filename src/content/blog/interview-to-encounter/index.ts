import type { Post } from "../types";
import en from "./en.md";
import es from "./es.md";

export const interviewToEncounter: Post = {
  date: "2026-05-20",
  cover: "/img/blog/interview-to-encounter.svg",
  topics: ["interviews"],
  en: {
    slug: "from-interview-to-encounter",
    title: "From interview to encounter",
    excerpt:
      "Many bad hires don't fail on competencies but on a desire nobody asked about. How to change the conversation.",
    body: en,
  },
  es: {
    slug: "de-la-entrevista-al-encuentro",
    title: "De la entrevista al encuentro",
    excerpt:
      "Muchas malas contrataciones no fallan por competencias, sino por un deseo que nadie preguntó. Cómo cambiar la conversación.",
    body: es,
  },
};

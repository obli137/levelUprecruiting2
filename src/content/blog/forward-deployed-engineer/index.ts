import type { Post } from "../types";
import en from "./en.md";
import es from "./es.md";

export const forwardDeployedEngineer: Post = {
  date: "2026-07-21",
  cover: "/img/blog/forward-deployed-engineer.svg",
  topics: ["roles"],
  en: {
    slug: "what-is-a-forward-deployed-engineer",
    title: "What is a Forward Deployed Engineer",
    excerpt:
      "The role that takes AI from demo to production: what it does, what skills it needs, and how to find and evaluate one.",
    body: en,
  },
  es: {
    slug: "que-es-un-forward-deployed-engineer",
    title: "Qué es un Forward Deployed Engineer",
    excerpt:
      "El rol que lleva la IA de la demo a producción: qué hace, qué habilidades pide y cómo buscarlo y evaluarlo.",
    body: es,
  },
};

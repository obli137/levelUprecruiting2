import type { Post } from "../types";
import en from "./en.md";
import es from "./es.md";

export const sevenAgents: Post = {
  date: "2026-07-08",
  cover: "/img/blog/seven-agents.svg",
  topics: ["ai"],
  en: {
    slug: "7-agents-for-recruiting",
    title: "7 agents for recruiting",
    excerpt:
      "Seven possible agents, from intake to offer, and the three questions to ask before you automate.",
    body: en,
  },
  es: {
    slug: "7-agentes-para-recruiting",
    title: "7 agentes para Recruiting",
    excerpt:
      "Siete agentes posibles, del intake a la oferta, y las tres preguntas para hacerse antes de automatizar.",
    body: es,
  },
};

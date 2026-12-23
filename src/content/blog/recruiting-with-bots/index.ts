import type { Post } from "../types";
import en from "./en.md";
import es from "./es.md";

export const recruitingWithBots: Post = {
  date: "2026-10-22",
  cover: "/img/blog/recruiting-with-bots.svg",
  topics: ["ai"],
  en: {
    slug: "recruiting-with-bots",
    title: "Recruiting with bots: from intake to feedback",
    excerpt:
      "What my process looks like today, step by step: what the bots do, what I still do, and why nothing goes out without my review.",
    body: en,
  },
  es: {
    slug: "recruiting-con-bots",
    title: "Recruiting con Bots: del relevamiento al feedback",
    excerpt:
      "Cómo es mi proceso hoy, paso a paso: qué hacen los bots, qué sigo haciendo yo y por qué nada sale sin mi revisión.",
    body: es,
  },
};

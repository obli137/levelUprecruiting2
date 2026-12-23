import type { Post } from "../types";
import en from "./en.md";
import es from "./es.md";

export const atsDataHygiene: Post = {
  date: "2026-06-04",
  cover: "/img/blog/ats-data-hygiene.svg",
  topics: ["process"],
  en: {
    slug: "ats-data-hygiene",
    title: "Data hygiene in the ATS",
    excerpt:
      "How to get reliable data without chasing the team: critical fields, stages with a purpose and a 20-minute ritual.",
    body: en,
  },
  es: {
    slug: "higiene-de-datos-en-el-ats",
    title: "Higiene de Datos en el ATS",
    excerpt:
      "Cómo tener datos confiables sin perseguir al equipo: campos críticos, etapas con propósito y un ritual de 20 minutos.",
    body: es,
  },
};

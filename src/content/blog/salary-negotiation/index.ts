import type { Post } from "../types";
import en from "./en.md";
import es from "./es.md";

export const salaryNegotiation: Post = {
  date: "2026-04-27",
  cover: "/img/blog/salary-negotiation.svg",
  topics: ["interviews"],
  en: {
    slug: "negotiation-in-recruiting",
    title: "Negotiation in recruiting: arbitrating, anchoring and holding the tension",
    excerpt:
      "Negotiation starts long before the offer. Bands, anchors and alternatives for reaching an agreement that lasts.",
    body: en,
  },
  es: {
    slug: "negociacion-en-recruiting",
    title: "Negociación en Recruiting: arbitrar, anclar y sostener la tensión",
    excerpt:
      "La negociación empieza mucho antes de la oferta. Bandas, anclas y alternativas para llegar a un acuerdo que dure.",
    body: es,
  },
};

type Item = { title: string; text: string };

export type ProgramId = "diagnosis" | "sprint" | "implementation";

export type Program = {
  slug: string;
  name: string;
  description: string;
  /** Text of the card on the consulting page. */
  card: { audience: string; format: string; deliverable: string };
  lead: string;
  duration: string;
  people: string;
  audience: string;
  scope: string[];
  steps: Item[];
  deliverable: string;
  next?: { program: ProgramId; text: string; cta: string };
  faq: { question: string; answer: string }[];
};

export type ConsultingContent = {
  metaTitle: string;
  description: string;
  eyebrow: string;
  title: string;
  titleAccent: string;
  lead: string;
  programsEyebrow: string;
  programsTitle: string;
  programCta: string;
  priceCta: string;
  program: {
    eyebrow: string;
    howCta: string;
    duration: string;
    people: string;
    audience: string;
    scope: string;
    steps: string;
    deliverable: string;
    faq: string;
    backCta: string;
  };
  closing: Item;
  programs: Record<ProgramId, Program>;
};

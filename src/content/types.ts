import type { Topic } from "./blog/types";
import type { ConsultingContent } from "./consulting/types";
import type { TalentDexContent } from "./talentdex/types";

export type Locale = "en" | "es";

type Item = { title: string; text: string };

/** The 3D scene has exactly three steps. `count` is how many engineers are left at each one. */
export type HowStep = Item & { count: string; image: string; imageAlt: string };

/** Both languages must fill every field, so a missing translation fails the build. */
export type HomeContent = {
  locale: Locale;
  meta: { title: string; description: string };
  emblemAlt: string;
  contactCta: string;
  nav: { how: string; roles: string; pricing: string; about: string; more: string; blog: string; openMenu: string; closeMenu: string };
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    lead: string;
    rolesCta: string;
    imageAlt: string;
    stats: { value: string; label: string }[];
  };
  clients: { label: string };
  roles: { eyebrow: string; title: string; cta: string; items: Item[] };
  how: {
    eyebrow: string;
    title: string;
    steps: [HowStep, HowStep, HowStep];
  };
  pricing: {
    eyebrow: string;
    title: string;
    text: string;
    items: { value: string; text: string }[];
  };
  about: {
    photoAlt: string;
    eyebrow: string;
    title: string;
    paragraphs: string[];
    cta: string;
    pageCta: string;
  };
  more: { eyebrow: string; title: string; items: (Item & { link?: { label: string; href: string } })[] };
  faq: { eyebrow: string; title: string; items: { question: string; answer: string }[] };
  closing: { title: string; text: string };
  aboutPage: {
    metaTitle: string;
    eyebrow: string;
    title: string;
    lead: string;
    photoCaption: string;
    founder: {
      eyebrow: string;
      name: string;
      role: string;
      paragraphs: string[];
      points: string[];
    };
    team: {
      title: string;
      text: string;
      members: { name: string; role: string; text: string; image: string }[];
    };
    closing: { title: string; text: string };
  };
  consulting: ConsultingContent;
  talentDex: TalentDexContent;
  blog: {
    eyebrow: string;
    title: string;
    lead: string;
    filterLabel: string;
    allTopics: string;
    topics: Record<Topic, string>;
    readCta: string;
    backCta: string;
  };
  chat: {
    open: string;
    close: string;
    title: string;
    note: string;
    greeting: string;
    questions: string[];
    inputLabel: string;
    placeholder: string;
    send: string;
    typing: string;
    error: string;
  };
  footer: { tagline: string };
};

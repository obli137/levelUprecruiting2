import type { HomeContent } from "./types";
import { consultingPath } from "@/lib/consulting";
import { atsUrl } from "@/lib/site";
import { consultingEn } from "./consulting/en";
import { talentDexEn } from "./talentdex/en";

export const en: HomeContent = {
  locale: "en",
  meta: {
    title: "levelUp — Tech recruiting for the AI era",
    description:
      "Recruiter-led, AI-powered tech recruiting. Senior engineers who already build with AI. Pay when they start.",
  },
  emblemAlt: "levelUp emblem",
  contactCta: "Chat on WhatsApp",
  nav: {
    how: "How it works",
    roles: "Roles",
    pricing: "Pricing",
    about: "About",
    more: "More services",
    blog: "Blog",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    eyebrow: "Tech recruiting for the AI era",
    title: "Engineers worth the wait.",
    titleAccent: "Without the wait.",
    lead: "Recruiter-led, AI-powered. We find senior engineers who already build with AI, from a network of 50,000 we have grown over 15 years.",
    rolesCta: "See the roles we fill →",
    imageAlt: "levelUp visor emblem in purple armor plates with a cyan glow",
    stats: [
      { value: "15 yrs", label: "recruiting tech talent" },
      { value: "50,000", label: "engineers in our network" },
      { value: "$0", label: "upfront" },
    ],
  },
  clients: { label: "Some of our clients" },
  roles: {
    eyebrow: "Roles we hire",
    title: "Senior engineers who ship, not just pass interviews.",
    cta: "Hire for this role →",
    items: [
      { title: "AI & ML engineers", text: "LLM apps, RAG, evals, MLOps." },
      { title: "Forward Deployed Engineers", text: "Engineers who build with your customers." },
      { title: "Data engineers", text: "Pipelines, warehouses, analytics platforms." },
      { title: "Product & full-stack", text: "Product engineers, frontend, backend." },
    ],
  },
  how: {
    eyebrow: "How it works",
    title: "From kickoff to first day, in three steps.",
    steps: [
      {
        title: "Search",
        text: "We map the role with you, then search our 50,000-engineer network and the market.",
        count: "50,000",
        image: "/img/step-search.webp",
        imageAlt: "Radar emblem",
      },
      {
        title: "Vetting",
        text: "Recruiter interviews and technical screening. You get a short list with a skill-by-skill match in 3 to 5 business days.",
        count: "3",
        image: "/img/step-vetting.webp",
        imageAlt: "Shield emblem with a checkmark",
      },
      {
        title: "Hire",
        text: "You interview and choose. We help close the offer. You pay when they start.",
        count: "1",
        image: "/img/step-hire.webp",
        imageAlt: "Access badge emblem",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    title: "Pay when they start.",
    text: "No retainer, no upfront fee. If we don't place someone, you don't pay.",
    items: [
      { value: "$0", text: "to start a search" },
      { value: "1", text: "fee, only when your hire starts" },
      { value: "90", text: "day guarantee: if they resign, we replace them for free" },
    ],
  },
  about: {
    photoAlt: "Mariano Obligado on stage, giving a talk about AI",
    eyebrow: "About",
    title: "A recruiter who has built talent teams from scratch.",
    paragraphs: [
      "levelUp is led by Mariano Obligado. He has spent 15 years recruiting tech talent and built the Talent function from zero at Flux IT, Truenorth and Mindtech.",
      "We use AI to search and screen faster. Every shortlist is still reviewed by a recruiter before it reaches you.",
    ],
    cta: "Talk to Mariano →",
    pageCta: "Meet the team →",
  },
  more: {
    eyebrow: "Beyond hiring",
    title: "More from levelUp",
    items: [
      {
        title: "AI for HR teams",
        text: "Consulting to bring AI into your recruiting process.",
        link: { label: "See the programs →", href: consultingPath("en") },
      },
      { title: "levelUp HR Academy", text: "Training for recruiters and HR leaders." },
      {
        title: "Free ATS",
        text: "The applicant tracking system we use, open to your team.",
        link: { label: "Go to the ATS →", href: atsUrl },
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions hiring managers ask.",
    items: [
      {
        question: "How does pricing work?",
        answer: "You pay one fee when your hire starts. Nothing before that.",
      },
      {
        question: "What makes an engineer right for the AI era?",
        answer:
          "Strong fundamentals plus hands-on work with AI tools and models. We screen for both, not for buzzwords on a CV.",
      },
      {
        question: "How fast do we see candidates?",
        answer: "We present the first candidates in 3 to 5 business days.",
      },
      {
        question: "What if the person resigns?",
        answer:
          "You have a 90-day guarantee from their start date. If they resign in that time, we replace them for free.",
      },
    ],
  },
  closing: {
    title: "Your next senior engineer is already in our network.",
    text: "Tell us the role. You pay when they start.",
  },
  consulting: consultingEn,
  talentDex: talentDexEn,
  aboutPage: {
    metaTitle: "About us",
    eyebrow: "About us",
    title: "Built to hire in Latin America",
    lead: "levelUp helps US companies build engineering hubs in the region. Before the search starts, we decide which country fits the role and what the talent actually costs.",
    photoCaption: "Argentine HR Congress",
    founder: {
      eyebrow: "Founder",
      name: "Mariano Obligado",
      role: "Founder of levelUp · LinkedIn Top Voice · Talent Acquisition",
      paragraphs: [
        "Mariano Obligado has spent fifteen years hiring technical teams in Latin America. US companies work with him when they are opening a hub and need a read on the market: which country has depth for the role, which seniority is realistic, and what a strong hire costs once salary, benefits, and contractor markup are included.",
        "He is a LinkedIn Top Voice in Talent Acquisition and a speaker at the Argentine HR Congress. The person who calibrates the role owns the search, including the country, the level, and the budget.",
      ],
      points: [
        "Which country for which role, before outreach starts.",
        "The real cost of the hire: salary, benefits, and markup.",
        "AI, data, cloud, and the product engineers around them.",
        "Direct hire. No fee until they start.",
      ],
    },
    team: {
      title: "The team",
      text: "The search is run by the people on this page. They work the Latin America market every day.",
      members: [
        {
          name: "Mercedes Guevara Lynch",
          role: "Technical Recruiter",
          text: "Finds the engineers and holds the first conversation.",
          image: "/img/team/mercedes.webp",
        },
        {
          name: "Martin Narvaja",
          role: "Recruiting Lead",
          text: "Owns the search with the hiring manager, from the brief to the offer.",
          image: "/img/team/martin.webp",
        },
        {
          name: "Maria Vivequin",
          role: "Technical Recruiter",
          text: "Screens for the work the team actually needs done.",
          image: "/img/team/maria.webp",
        },
      ],
    },
    closing: {
      title: "Opening a hub, or one role?",
      text: "Tell us the work. We’ll recommend the country, the level, and a cost range, then bring people worth interviewing.",
    },
  },
  blog: {
    eyebrow: "Blog",
    title: "The Recruiter's Logbook.",
    lead: "Articles by Mariano on hiring, selection processes and AI in recruiting. First published in Spanish in his LinkedIn newsletter.",
    filterLabel: "Filter articles by topic",
    allTopics: "All",
    topics: {
      ai: "AI in recruiting",
      process: "Process and metrics",
      interviews: "Interviews and offers",
      roles: "Roles and searches",
    },
    readCta: "Read article →",
    backCta: "← All articles",
  },
  chat: {
    open: "Ask a question",
    close: "Close chat",
    title: "Ask levelUp",
    note: "AI assistant. It can make mistakes; confirm the details on WhatsApp.",
    greeting: "Hi, I'm levelUp's AI assistant. Ask me about our hiring process, pricing or guarantee.",
    questions: ["How does pricing work?", "How fast do we see candidates?", "What roles do you fill?"],
    inputLabel: "Your question",
    placeholder: "Write your question",
    send: "Send",
    typing: "Writing an answer",
    error: "I can't answer right now. Try again, or message us on WhatsApp.",
  },
  footer: { tagline: "Tech recruiting for the AI era" },
};

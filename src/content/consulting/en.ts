import type { ConsultingContent } from "./types";

export const consultingEn: ConsultingContent = {
  metaTitle: "AI consulting for recruiting",
  description:
    "Three programs to bring AI into your recruiting process: diagnosis, sprint, and implementation with AI Fluency.",
  eyebrow: "AI consulting",
  title: "AI in recruiting,",
  titleAccent: "with a recruiter's judgment.",
  lead: "The method, the stack, and the programs. AI prepares. The team decides.",
  programsEyebrow: "Programs",
  programsTitle: "Start here",
  programCta: "See program →",
  priceCta: "Ask for pricing",
  program: {
    eyebrow: "Program",
    howCta: "See how it works",
    duration: "Duration",
    people: "Who joins",
    audience: "Who it is for",
    scope: "What we work on",
    steps: "How it works",
    deliverable: "What you leave with",
    faq: "FAQ",
    backCta: "← All programs",
  },
  closing: {
    title: "Ask for pricing",
    text: "Tell us about the team and the process. We reply on WhatsApp.",
  },
  programs: {
    diagnosis: {
      slug: "diagnosis",
      name: "AI in Recruiting Diagnosis",
      description:
        "Two weeks to map the process, pick the priority layer, and leave with a 90-day plan.",
      card: {
        audience: "For teams that do not know where to start.",
        format: "2 weeks · TA lead and 2 or 3 people",
        deliverable: "You leave with a process map, a priority layer, and a 90-day plan.",
      },
      lead: "For teams that still do not know where to start.",
      duration: "2 weeks",
      people: "TA lead plus 2 or 3 people",
      audience:
        "Talent Acquisition teams that want to add AI and are not sure what to automate first.",
      scope: [
        "The six layers: intake, sourcing, screening, interviews, follow-up, and offer.",
        "Where time is lost and where the candidate experience breaks.",
        "What an agent can prepare and what the team still has to decide.",
      ],
      steps: [
        { title: "Kickoff", text: "A conversation with the TA lead about roles, stack, and pain." },
        { title: "Map", text: "We walk the real process, not the one on the slide." },
        { title: "Priority", text: "We pick the layer where AI helps with the least risk." },
        { title: "Plan", text: "We close a 90-day plan the team can run." },
      ],
      deliverable: "Process map, priority layer, and a 90-day plan.",
      next: {
        program: "sprint",
        text: "If you already know where it hurts, the next step is the sprint.",
        cta: "See the Conversational Recruiting Sprint →",
      },
      faq: [
        {
          question: "Do we need AI in place already?",
          answer: "No. This program is for setting the starting point.",
        },
        {
          question: "Do you install agents?",
          answer:
            "No. You leave with the map and the plan. Building happens in the sprint or the implementation.",
        },
        {
          question: "Who needs to be there?",
          answer: "The TA lead and two or three people who run the process.",
        },
        {
          question: "Is the price published?",
          answer: "No. We talk it through on WhatsApp based on the team.",
        },
      ],
    },
    sprint: {
      slug: "conversational-recruiting-sprint",
      name: "Conversational Recruiting Sprint",
      description:
        "Four weeks to put one or two automations in production on your ATS or chat, with a playbook.",
      card: {
        audience: "For teams already using loose AI.",
        format: "4 weeks · up to 6 recruiters",
        deliverable:
          "You leave with one or two automations in production on your ATS or chat, plus a playbook.",
      },
      lead: "For teams already using loose AI who want something in production.",
      duration: "4 weeks",
      people: "Up to 6 recruiters",
      audience:
        "Teams trying prompts and chats that still do not have a flow the rest of the team can run.",
      scope: [
        "One or two automations on the ATS or chat you already use.",
        "Recruiter judgment: what AI prepares and what a person decides.",
        "A playbook so it does not depend on whoever built it.",
      ],
      steps: [
        {
          title: "Pick the flow",
          text: "We define one or two automations with an owner and a success bar.",
        },
        { title: "Build", text: "We put them on the team's ATS or chat." },
        {
          title: "Run it on open roles",
          text: "The team uses them on live searches and we adjust.",
        },
        { title: "Leave the playbook", text: "We document how to run, review, and stop it." },
      ],
      deliverable: "One or two automations in production on your ATS or chat, with a playbook.",
      next: {
        program: "implementation",
        text: "If you want the full system, the next step is implementation.",
        cta: "See Implementation + AI Fluency →",
      },
      faq: [
        {
          question: "Do you change the ATS?",
          answer: "No. We work on the ATS or chat the team already uses.",
        },
        {
          question: "How many automations?",
          answer: "One or two. The sprint does not try to cover all six layers.",
        },
        {
          question: "Do we need the diagnosis first?",
          answer:
            "It helps if the team cannot pick a flow. It is not required when the priority is already clear.",
        },
        {
          question: "Who joins?",
          answer: "Up to six recruiters who will run what stays in production.",
        },
      ],
    },
    implementation: {
      slug: "implementation",
      name: "Implementation + AI Fluency",
      description:
        "Eight to twelve weeks for agents, workflows, documentation, training, and TA team metrics.",
      card: {
        audience: "For teams that want the full system.",
        format: "8 to 12 weeks · TA team and hiring managers",
        deliverable:
          "You leave with agents and workflows, documentation, training, and metrics.",
      },
      lead: "For teams that want the full system, not a one-off experiment.",
      duration: "8 to 12 weeks",
      people: "TA team and hiring managers",
      audience:
        "Teams that have decided to add AI to the process and need agents, a way of working, and shared judgment.",
      scope: [
        "Agents and workflows on the layers the diagnosis marked as priority.",
        "Documentation to run, review, and stop what AI prepares.",
        "AI Fluency for recruiters and hiring managers, plus system metrics.",
      ],
      steps: [
        {
          title: "Scope",
          text: "We start from the map and the plan. If they do not exist, the first weeks build them.",
        },
        { title: "Build", text: "Agents and workflows on the current stack." },
        {
          title: "Judgment",
          text: "We train the team in AI Fluency: what to delegate, what to question, and what never to hand off.",
        },
        {
          title: "Operations",
          text: "We leave documentation and metrics so the team can continue without us in the middle.",
        },
      ],
      deliverable: "Agents and workflows, documentation, training, and metrics.",
      faq: [
        { question: "Does this replace the team?", answer: "No. AI prepares. The team decides." },
        {
          question: "Is AI Fluency included?",
          answer: "Yes. Training is part of the program, not an add-on.",
        },
        {
          question: "Do we need the diagnosis first?",
          answer: "It helps. If you have not done it, the first weeks cover the map.",
        },
        {
          question: "Do you publish the price?",
          answer: "No. We talk it through on WhatsApp based on scope and team.",
        },
        { question: "What stack do you use?", answer: "The one the team already has." },
      ],
    },
  },
};

import type { TalentDexContent } from "./types";

export const talentDexEn: TalentDexContent = {
  eyebrow: "Role guide",
  title: "TalentDex",
  lead: "What each role we hire actually does, in plain words. Pick one to open its entry.",
  description:
    "A plain-language guide to the tech roles levelUp hires: what each one does, what they deliver, the tools they use and when you need one.",
  homeCta: "What does each role do? Open the TalentDex →",
  filterLabel: "Filter roles by type",
  allTypes: "All",
  types: { ai: "AI", data: "Data", product: "Product", cloud: "Cloud" },
  unknown: { title: "Another role?", cta: "Ask us on WhatsApp" },
  back: "All roles",
  previous: "Previous role",
  next: "Next role",
  focusTitle: "Where the work goes",
  focusNote: "A guide based on a typical role. It changes with each company.",
  focusAreas: {
    models: "AI models",
    data: "Data",
    interface: "Interface",
    infrastructure: "Infrastructure",
    people: "Users and clients",
  },
  focusValue: (value) => `${value} out of 5`,
  does: "What they do",
  result: "What they leave you with",
  tools: "Usual tools",
  hireWhen: "Hire one when",
  versus: (name) => `How it compares: ${name}`,
  versusCta: (name) => `See ${name} →`,
  roles: {
    "ai-engineer": {
      summary:
        "Builds product features on top of existing AI models: assistants, search over your documents, agents that complete tasks.",
      does: [
        "Connects language models to your data and your tools.",
        "Designs the instructions, the context and the limits the model works with.",
        "Writes evals: tests that measure whether the answers are good.",
        "Keeps response time and cost per use under control.",
      ],
      result: "An AI feature your customers use, with a way to know when it fails.",
      hireWhen: "You have a use case for AI and need it working inside your product, beyond the demo.",
      versus: {
        role: "ml-engineer",
        text: "The AI Engineer starts from a model that already exists and builds with it. The ML Engineer trains models with your own data.",
      },
    },
    "ml-engineer": {
      summary:
        "Trains models that learn from your data to predict, classify or recommend, and gets them into production.",
      does: [
        "Turns a business question into something a model can predict.",
        "Prepares the training data and picks the signals that matter.",
        "Trains, compares and tunes models.",
        "Puts the chosen model in production and checks it stays accurate.",
      ],
      result: "A model of your own that makes a specific decision: detect fraud, forecast demand, order results.",
      hireWhen: "You have historical data and a decision that repeats many times a day.",
      versus: {
        role: "mlops-engineer",
        text: "The ML Engineer creates the model. The MLOps Engineer builds the platform where it is trained, deployed and monitored.",
      },
    },
    "mlops-engineer": {
      summary:
        "Builds and runs the platform that lets a team train, deploy and monitor models without doing it by hand.",
      does: [
        "Automates the path of a model from experiment to production.",
        "Keeps versions of models and data, so any result can be reproduced.",
        "Monitors models and warns when their quality drops.",
        "Manages compute, GPUs included, and what it costs.",
      ],
      result: "A process where updating a model is routine and rolling it back is too.",
      hireWhen: "You already have several models in production and each update depends on one person.",
      versus: {
        role: "cloud-engineer",
        text: "Both work on infrastructure. The MLOps Engineer specializes in what models need: training data, versions, evaluation and drift.",
      },
    },
    "forward-deployed-engineer": {
      summary:
        "Works alongside your customer to understand their problem, build the solution and get it running in their operation.",
      does: [
        "Talks to users and leaders to learn how the process really works.",
        "Defines the technical scope and builds the integration or the app.",
        "Deploys it with the customer's data, permissions and systems.",
        "Supports adoption and brings what they learned back to product.",
      ],
      result: "Your product working inside a customer's operation, and people using it.",
      hireWhen: "Your product needs adapting to each customer and deals stall between the demo and production.",
      versus: {
        role: "product-engineer",
        text: "The Forward Deployed Engineer builds for one customer at a time, close to their team. The Product Engineer builds for all your users.",
      },
    },
    "data-engineer": {
      summary:
        "Builds the pipes that collect data from every system, clean it and leave it ready to use.",
      does: [
        "Connects the sources: apps, databases, external services.",
        "Builds pipelines that move and transform the data on schedule.",
        "Designs the warehouse where everything is stored.",
        "Detects missing, late or wrong data before others do.",
      ],
      result: "Complete, up-to-date data in one place, for reports, products and models.",
      hireWhen: "Your data is spread across systems and someone puts it together by hand.",
      versus: {
        role: "analytics-engineer",
        text: "The Data Engineer gets the data to the warehouse. The Analytics Engineer turns it into tables and metrics the business understands.",
      },
    },
    "analytics-engineer": {
      summary:
        "Turns raw data into clear tables and metrics, so the whole company works with the same numbers.",
      does: [
        "Agrees with each team on what every metric means.",
        "Models the data in the warehouse with tested, versioned code.",
        "Documents where each number comes from.",
        "Prepares the base for dashboards and analysis.",
      ],
      result: "One definition for each metric, and reports people trust.",
      hireWhen: "Two teams bring different numbers for the same question.",
      versus: {
        role: "data-engineer",
        text: "The Analytics Engineer works close to the business, on meaning and metrics. The Data Engineer works on collecting and moving the data.",
      },
    },
    "product-engineer": {
      summary:
        "Takes a user problem from the first conversation to a feature in production, and decides much of the way there.",
      does: [
        "Talks to users and reads how they use the product.",
        "Proposes what to build and what to leave out.",
        "Builds the feature end to end, often in small versions.",
        "Measures whether it solved the problem and adjusts.",
      ],
      result: "Features that solve a user problem, shipped without a detailed spec.",
      hireWhen: "You have a small team and need engineers who also make product decisions.",
      versus: {
        role: "full-stack-engineer",
        text: "They can share the same technical skills. The Product Engineer also owns what gets built and whether it worked.",
      },
    },
    "full-stack-engineer": {
      summary:
        "Works on every layer of an application: the screens people see, the logic behind them and the database.",
      does: [
        "Builds complete features, from the button to the stored data.",
        "Designs the APIs that connect the interface to the server.",
        "Fixes problems that cross several layers.",
        "Tests and deploys their own work.",
      ],
      result: "Complete features, with no handoff between frontend and backend.",
      hireWhen: "You are building a first version, or your team needs someone who can move across the whole codebase.",
      versus: {
        role: "backend-engineer",
        text: "The Full-stack Engineer covers the whole application. The Backend Engineer goes deeper into the server: scale, data and reliability.",
      },
    },
    "frontend-engineer": {
      summary: "Builds what people see and touch: screens that are clear, fast and work on any device.",
      does: [
        "Turns designs into working interfaces.",
        "Builds reusable components, so the product looks consistent.",
        "Improves loading speed and response.",
        "Makes sure everyone can use it, including people with disabilities.",
      ],
      result: "An interface that is easy to use and easy to extend.",
      hireWhen: "Your product works but feels slow, inconsistent or hard to use.",
      versus: {
        role: "full-stack-engineer",
        text: "The Frontend Engineer specializes in the interface. The Full-stack Engineer also covers the server and the database, with less depth in each.",
      },
    },
    "backend-engineer": {
      summary:
        "Builds the part of the product nobody sees: business rules, data and the services everything else depends on.",
      does: [
        "Designs and builds APIs and services.",
        "Models the database and keeps it fast.",
        "Integrates payments, sign-in and other external systems.",
        "Prepares the system for more users and for failures.",
      ],
      result: "Services that respond quickly, protect the data and hold up as you grow.",
      hireWhen: "The product slows down or fails with more users, or its business rules are getting complex.",
      versus: {
        role: "cloud-engineer",
        text: "The Backend Engineer writes the services. The Cloud Engineer builds the environment where they run.",
      },
    },
    "cloud-engineer": {
      summary:
        "Designs and maintains the cloud infrastructure your software runs on: servers, networks, permissions and backups.",
      does: [
        "Defines the infrastructure as code, so it can be reviewed and repeated.",
        "Automates how new versions are deployed.",
        "Sets up security, access and backups.",
        "Watches uptime and the monthly bill.",
      ],
      result: "A stable, secure environment where shipping a new version is routine.",
      hireWhen: "Deploying is slow or risky, or your cloud bill grows and nobody can explain it.",
      versus: {
        role: "backend-engineer",
        text: "The Cloud Engineer looks after the ground the software runs on. The Backend Engineer builds the software itself.",
      },
    },
  },
};

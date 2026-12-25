import type { TalentDexContent } from "./types";

export const talentDexEn: TalentDexContent = {
  eyebrow: "Role guide",
  title: "TalentDex",
  lead: "What each role we hire actually does, in plain words. Pick one to open its entry.",
  description:
    "A plain-language guide to the tech roles levelUp hires: what each one does, what they deliver, the tools they use and when you need one.",
  home: {
    eyebrow: "Roles we hire",
    title: "We know the roles we hire from the inside.",
    text: "What each one does, when you need it and which role it gets mistaken for. Pick one.",
    open: "Open the full entry →",
    all: (count) => `See all ${count} roles in the TalentDex →`,
  },
  filterLabel: "Filter roles by type",
  allTypes: "All",
  types: {
    ai: "AI",
    data: "Data",
    software: "Software",
    cloud: "Cloud",
    quality: "Quality",
    design: "Design",
    product: "Product",
    business: "Business",
    leadership: "Leadership",
  },
  unknown: { title: "Another role?", cta: "Ask us on WhatsApp" },
  back: "All roles",
  previous: "Previous role",
  next: "Next role",
  focusTitle: "Where the work goes",
  focusNote: "A guide based on a typical role. It changes with each company.",
  focusAreas: {
    code: "Code",
    models: "AI models",
    data: "Data",
    interface: "Interface",
    infrastructure: "Infrastructure",
    people: "Users and clients",
    team: "Team and strategy",
  },
  focusValue: (value) => `${value} out of 5`,
  does: "What they do",
  result: "What they leave you with",
  tools: "Usual tools",
  aliases: "Also posted as",
  hireWhen: "Hire one when",
  versus: (name) => `How it compares: ${name}`,
  versusCta: (name) => `See ${name} →`,
  closing: {
    title: "Looking for one of these roles?",
    text: "Tell us what you need. You pay when they start.",
  },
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
    "data-scientist": {
      summary:
        "Uses data and statistics to answer business questions and anticipate what is going to happen.",
      does: [
        "Turns a business doubt into a question the data can answer.",
        "Explores the data and tests hypotheses.",
        "Designs experiments and measures their effect.",
        "Builds prototypes of predictive models and explains their results.",
      ],
      result: "Answers with evidence behind them, and models that show whether an idea is worth it.",
      hireWhen: "You have a lot of data and important decisions still depend on intuition.",
      versus: {
        role: "ml-engineer",
        text: "The Data Scientist researches and tests whether a model is worth building. The ML Engineer takes it to production and keeps it running.",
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
    "data-analyst": {
      summary:
        "Reads the company's data and turns it into reports and answers that help people decide.",
      does: [
        "Answers questions from sales, product or finance with data.",
        "Builds dashboards for following the business.",
        "Detects changes and explains what is behind them.",
        "Checks that the numbers are right before sharing them.",
      ],
      result: "Clear reports and answers in time to make a decision.",
      hireWhen: "Your teams ask for data every week and nobody has time to prepare it.",
      versus: {
        role: "analytics-engineer",
        text: "The Data Analyst uses the data to answer questions. The Analytics Engineer builds the tables and metrics those answers come from.",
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
    "mobile-engineer": {
      summary:
        "Builds the apps people install on their phones, for iPhone, Android or both.",
      does: [
        "Builds the screens and the logic of the app.",
        "Uses what the phone offers: camera, location, notifications.",
        "Makes it work with a poor connection and little battery.",
        "Publishes versions in the app stores and follows up on crashes.",
      ],
      result: "An app that is fast, stable and available in the stores.",
      hireWhen: "Your customers use the product mainly on their phones, or need features a website can't offer.",
      versus: {
        role: "frontend-engineer",
        text: "The Mobile Engineer builds apps that are installed. The Frontend Engineer builds interfaces that open in a browser.",
      },
    },
    "salesforce-developer": {
      summary:
        "Adapts Salesforce to how your company sells and serves customers, with code where the standard settings fall short.",
      does: [
        "Builds custom screens, automations and business rules inside Salesforce.",
        "Connects it to your other systems, such as billing or support.",
        "Keeps customer data clean and permissions in order.",
        "Tests and releases changes without interrupting the sales team.",
      ],
      result: "A CRM that follows your process and saves the team manual work.",
      hireWhen: "Your team works around Salesforce with spreadsheets, or the settings no longer cover what you need.",
      versus: {
        role: "backend-engineer",
        text: "The Salesforce Developer builds inside one platform and knows its rules and limits. The Backend Engineer builds services from scratch, on any technology.",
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
    "devops-sre": {
      summary:
        "Makes releasing software fast and safe, and keeps it running when something fails.",
      does: [
        "Automates the path from a code change to production.",
        "Sets up monitoring and alerts that catch problems early.",
        "Leads the response to outages and the review afterwards.",
        "Agrees with the team on how much failure is acceptable, and measures it.",
      ],
      result: "Frequent releases, shorter outages and clear data on how reliable the system is.",
      hireWhen: "Every release is an event, or you find out about outages from your customers.",
      versus: {
        role: "cloud-engineer",
        text: "The DevOps / SRE works on how software is released and stays up. The Cloud Engineer works on the infrastructure underneath. In small teams, one person does both.",
      },
    },
    "security-engineer": {
      summary:
        "Protects your systems and data: finds weak points before an attacker does and prepares the response.",
      does: [
        "Reviews code, systems and access for risks.",
        "Tests the defenses with controlled attacks.",
        "Monitors for suspicious activity and responds to incidents.",
        "Helps meet the security requirements of clients and audits.",
      ],
      result: "Known and prioritized risks, and a plan for when something happens.",
      hireWhen: "You handle sensitive data, or a large client asks for security guarantees before signing.",
      versus: {
        role: "cloud-engineer",
        text: "The Security Engineer looks for ways a system could be attacked. The Cloud Engineer builds and maintains the infrastructure, with security as one part of the job.",
      },
    },
    "solutions-architect": {
      summary:
        "Designs how the pieces of a system fit together to solve a business need, before the team starts building.",
      does: [
        "Turns business requirements into a technical design.",
        "Compares options and explains cost, risk and time for each.",
        "Defines how systems connect and share data.",
        "Supports the teams that build it and adjusts the design.",
      ],
      result: "A design that business and engineering both understand, with the trade-offs in writing.",
      hireWhen: "You are about to connect several systems, migrate a platform or sell complex projects to large clients.",
      versus: {
        role: "staff-engineer",
        text: "The Solutions Architect starts from a business or client need and designs the solution. The Staff Engineer works inside the engineering team and stays with the code over time.",
      },
    },
    "manual-qa": {
      summary:
        "Uses the product the way a real person would, looking for what breaks before your users find it.",
      does: [
        "Designs test cases from what the product should do.",
        "Explores the product without a script to find unexpected failures.",
        "Reports each problem with the steps to reproduce it.",
        "Confirms that fixes work and that nothing else broke.",
      ],
      result: "Fewer problems in production, and clear reports the team can act on.",
      hireWhen: "Your users find the bugs, or developers test their own work with no time to do it well.",
      versus: {
        role: "qa-automation-engineer",
        text: "Manual QA brings human judgment to new or changing features. The QA Automation Engineer writes code that repeats the checks that are already known.",
      },
    },
    "qa-automation-engineer": {
      summary:
        "Writes programs that test your product automatically every time someone changes the code.",
      does: [
        "Decides which checks are worth automating.",
        "Writes tests for screens, APIs and complete user flows.",
        "Runs them on every change, before it reaches production.",
        "Keeps the tests fast and reliable, so the team trusts them.",
      ],
      result: "A safety net that warns within minutes when a change breaks something.",
      hireWhen: "Testing everything by hand before each release takes days.",
      versus: {
        role: "manual-qa",
        text: "The QA Automation Engineer programs repeatable checks. Manual QA explores and judges what a program can't, such as whether something is confusing.",
      },
    },
    "product-designer": {
      summary:
        "Decides how the product should work and look to solve a user problem, from the first idea to the final design.",
      does: [
        "Helps define the problem along with product and engineering.",
        "Sketches and prototypes several solutions.",
        "Tests them with users before building.",
        "Designs the final screens and follows them until they ship.",
      ],
      result: "A solution tested with users and ready to build, with the reasons behind it.",
      hireWhen: "You have a digital product and design decisions are being made by whoever codes the screen.",
      versus: {
        role: "ux-ui-designer",
        text: "The Product Designer also takes part in what to build and measures its effect. The UX/UI Designer focuses on how the screens work and look.",
      },
    },
    "ux-ui-designer": {
      summary:
        "Designs the screens of an app or site: how people move through them and how they look.",
      does: [
        "Organizes the information and the steps of each flow.",
        "Draws wireframes and then the final screens.",
        "Defines colors, type and components in a design system.",
        "Prepares the files and details developers need.",
      ],
      result: "Clear, consistent screens that developers can build without guessing.",
      hireWhen: "You are launching or redesigning an app or a site and need the screens designed.",
      versus: {
        role: "frontend-engineer",
        text: "The UX/UI Designer designs the screens. The Frontend Engineer turns them into code that works.",
      },
    },
    "ux-researcher": {
      summary:
        "Finds out what your users need and where they get stuck, by talking to them and watching them use the product.",
      does: [
        "Plans what the team needs to learn and how to learn it.",
        "Runs interviews, surveys and usability tests.",
        "Finds patterns in what people say and do.",
        "Turns findings into recommendations for product and design.",
      ],
      result: "Decisions based on evidence from real users.",
      hireWhen: "The team argues about what users want and nobody has asked them.",
      versus: {
        role: "business-analyst",
        text: "The UX Researcher studies the people who use the product. The Business Analyst studies how the company works and what it needs from a system.",
      },
    },
    "product-manager": {
      summary:
        "Decides which problems the product should solve and in what order, and gets everyone working toward the same goal.",
      does: [
        "Learns from users, the market and the data.",
        "Sets priorities and explains why.",
        "Defines with design and engineering what gets built.",
        "Measures the result and decides what to do next.",
      ],
      result: "A product with direction: the team knows what it is building and why.",
      hireWhen: "The list of requests keeps growing and priorities change depending on who asks.",
      versus: {
        role: "project-manager",
        text: "The Product Manager decides what to build and why. The Project Manager makes sure what was decided is delivered on time.",
      },
    },
    "business-analyst": {
      summary:
        "Translates between the business and the technical team: what the company needs and what has to be built.",
      does: [
        "Maps how a process works today and where it fails.",
        "Gathers requirements from each area and resolves contradictions.",
        "Writes them so the technical team can build them.",
        "Checks that what was delivered solves the original need.",
      ],
      result: "Clear requirements, agreed by everyone, before money goes into development.",
      hireWhen: "Projects come back because what was built is not what the business asked for.",
      versus: {
        role: "solutions-architect",
        text: "The Business Analyst defines what the business needs. The Solutions Architect defines how the technology will solve it.",
      },
    },
    "project-manager": {
      summary:
        "Coordinates people, dates and budget so that a project is finished as agreed.",
      does: [
        "Plans the stages, the dates and who does what.",
        "Follows progress and warns early when something slips.",
        "Solves blockers between teams and suppliers.",
        "Keeps clients and management informed.",
      ],
      result: "Projects that finish, with no surprises about dates or cost.",
      hireWhen: "Several teams or suppliers depend on each other and nobody sees the whole plan.",
      versus: {
        role: "engineering-manager",
        text: "The Project Manager looks after the plan of a project. The Engineering Manager looks after the people on a team, beyond any one project.",
      },
    },
    "technical-recruiter": {
      summary:
        "Finds, evaluates and brings in tech talent, and understands the role well enough to tell a good profile from a good CV.",
      does: [
        "Defines with the hiring manager what the role really needs.",
        "Searches for people who are not looking for a job and starts the conversation.",
        "Interviews and filters before the technical team spends its time.",
        "Guides the person and the company through to the offer.",
      ],
      result: "A short list of people who can do the job and want it.",
      hireWhen: "Your engineers spend hours interviewing people who don't fit, or key searches stay open for months.",
      versus: {
        role: "engineering-manager",
        text: "The Technical Recruiter finds and evaluates candidates for the role. The Engineering Manager makes the hiring decision and leads the person afterwards.",
      },
    },
    "staff-engineer": {
      summary:
        "A very senior engineer who solves the problems that cross several teams and sets the technical direction, without managing people.",
      does: [
        "Takes on the hardest or riskiest technical problems.",
        "Proposes technical direction and gets teams to agree on it.",
        "Reviews key designs before they become expensive to change.",
        "Helps other engineers grow.",
      ],
      result: "Technical decisions that hold up over time and teams that build in the same direction.",
      hireWhen: "Several teams solve the same problem in different ways, or nobody owns the big technical decisions.",
      versus: {
        role: "engineering-manager",
        text: "Both lead. The Staff Engineer leads through technical work. The Engineering Manager leads people: hiring, growth and priorities.",
      },
    },
    "engineering-manager": {
      summary:
        "Leads a team of engineers: who is on it, what they work on and how they grow.",
      does: [
        "Hires, gives feedback and supports each person's career.",
        "Agrees on priorities with product and protects the team's focus.",
        "Removes whatever is blocking the work.",
        "Answers for what the team delivers, and when.",
      ],
      result: "A stable team that delivers predictably and wants to stay.",
      hireWhen: "One person leads too many engineers, or your best developer spends the day in meetings.",
      versus: {
        role: "cto",
        text: "The Engineering Manager leads one or a few teams day to day. The CTO sets the technology strategy for the whole company.",
      },
    },
    "cto": {
      summary:
        "Sets the technology direction of the company and answers for it to the CEO, the board and clients.",
      does: [
        "Decides what to build, what to buy and what to stop maintaining.",
        "Designs the engineering organization and hires its leaders.",
        "Manages the technology budget, security and risk.",
        "Explains technology in business terms, and the business to the team.",
      ],
      result: "A technology strategy tied to the business, and an organization able to carry it out.",
      hireWhen: "Technology is central to your business and nobody at the leadership table is responsible for it.",
      versus: {
        role: "staff-engineer",
        text: "The CTO decides direction, budget and organization. The Staff Engineer goes deep into specific technical problems and does not manage the organization.",
      },
    },
  },
};

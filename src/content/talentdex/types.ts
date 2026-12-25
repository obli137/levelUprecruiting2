export type RoleId =
  | "ai-engineer"
  | "ml-engineer"
  | "mlops-engineer"
  | "forward-deployed-engineer"
  | "data-scientist"
  | "data-engineer"
  | "analytics-engineer"
  | "data-analyst"
  | "product-engineer"
  | "full-stack-engineer"
  | "frontend-engineer"
  | "backend-engineer"
  | "mobile-engineer"
  | "salesforce-developer"
  | "cloud-engineer"
  | "devops-sre"
  | "security-engineer"
  | "solutions-architect"
  | "manual-qa"
  | "qa-automation-engineer"
  | "product-designer"
  | "ux-ui-designer"
  | "ux-researcher"
  | "product-manager"
  | "business-analyst"
  | "project-manager"
  | "technical-recruiter"
  | "staff-engineer"
  | "engineering-manager"
  | "cto";

export type RoleType =
  | "ai"
  | "data"
  | "software"
  | "cloud"
  | "quality"
  | "design"
  | "product"
  | "business"
  | "leadership";

export type FocusArea =
  | "code"
  | "models"
  | "data"
  | "interface"
  | "infrastructure"
  | "people"
  | "team";

/** What does not change between languages. Role names stay in English in both, as in job posts. */
export type Role = {
  /** Also the page's slug and the name of its picture in `public/img/talentdex/`. */
  id: RoleId;
  name: string;
  types: RoleType[];
  /** How much each area weighs in a typical week, from 1 to 5. A guide by levelUp, not a measurement. */
  focus: Record<FocusArea, 1 | 2 | 3 | 4 | 5>;
  tools: string[];
  /** Other names the role is posted under. */
  aliases: string[];
};

export type RoleEntry = {
  summary: string;
  does: string[];
  result: string;
  hireWhen: string;
  /** The role it gets mixed up with, and how to tell them apart. */
  versus: { role: RoleId; text: string };
};

export type TalentDexContent = {
  eyebrow: string;
  title: string;
  lead: string;
  description: string;
  /** The preview on the home page. */
  home: { eyebrow: string; title: string; text: string; open: string; all: (count: number) => string };
  filterLabel: string;
  allTypes: string;
  types: Record<RoleType, string>;
  unknown: { title: string; cta: string };
  back: string;
  previous: string;
  next: string;
  focusTitle: string;
  focusNote: string;
  focusAreas: Record<FocusArea, string>;
  /** Read by screen readers after the area's name. */
  focusValue: (value: number) => string;
  does: string;
  result: string;
  tools: string;
  aliases: string;
  hireWhen: string;
  versus: (name: string) => string;
  versusCta: (name: string) => string;
  closing: { title: string; text: string };
  roles: Record<RoleId, RoleEntry>;
};

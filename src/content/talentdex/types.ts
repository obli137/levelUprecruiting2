export type RoleId =
  | "ai-engineer"
  | "ml-engineer"
  | "mlops-engineer"
  | "forward-deployed-engineer"
  | "data-engineer"
  | "analytics-engineer"
  | "product-engineer"
  | "full-stack-engineer"
  | "frontend-engineer"
  | "backend-engineer"
  | "cloud-engineer";

export type RoleType = "ai" | "data" | "product" | "cloud";

export type FocusArea = "models" | "data" | "interface" | "infrastructure" | "people";

/** What does not change between languages. Role names stay in English in both, as in job posts. */
export type Role = {
  /** Also the page's slug and the name of its picture in `public/img/talentdex/`. */
  id: RoleId;
  name: string;
  types: RoleType[];
  /** How much each area weighs in a typical week, from 1 to 5. A guide by levelUp, not a measurement. */
  focus: Record<FocusArea, 1 | 2 | 3 | 4 | 5>;
  tools: string[];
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
  homeCta: string;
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
  hireWhen: string;
  versus: (name: string) => string;
  versusCta: (name: string) => string;
  roles: Record<RoleId, RoleEntry>;
};

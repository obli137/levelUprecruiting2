import type { FocusArea, Role, RoleType } from "./types";

export const roleTypes: RoleType[] = ["ai", "data", "product", "cloud"];

export const focusAreas: FocusArea[] = ["models", "data", "interface", "infrastructure", "people"];

/** In the order they are numbered. */
export const roles: Role[] = [
  {
    id: "ai-engineer",
    name: "AI Engineer",
    types: ["ai"],
    focus: { models: 4, data: 3, interface: 2, infrastructure: 3, people: 2 },
    tools: ["Python", "TypeScript", "LLM APIs", "RAG", "pgvector", "Evals"],
  },
  {
    id: "ml-engineer",
    name: "ML Engineer",
    types: ["ai", "data"],
    focus: { models: 5, data: 4, interface: 1, infrastructure: 3, people: 1 },
    tools: ["Python", "PyTorch", "scikit-learn", "SQL", "Spark", "MLflow"],
  },
  {
    id: "mlops-engineer",
    name: "MLOps Engineer",
    types: ["ai", "cloud"],
    focus: { models: 3, data: 3, interface: 1, infrastructure: 5, people: 1 },
    tools: ["Python", "Docker", "Kubernetes", "MLflow", "Terraform", "CI/CD"],
  },
  {
    id: "forward-deployed-engineer",
    name: "Forward Deployed Engineer",
    types: ["ai", "product"],
    focus: { models: 3, data: 3, interface: 3, infrastructure: 3, people: 5 },
    tools: ["Python", "TypeScript", "APIs", "SQL", "LLM APIs", "AWS"],
  },
  {
    id: "data-engineer",
    name: "Data Engineer",
    types: ["data"],
    focus: { models: 1, data: 5, interface: 1, infrastructure: 4, people: 1 },
    tools: ["SQL", "Python", "Spark", "Airflow", "Kafka", "Snowflake"],
  },
  {
    id: "analytics-engineer",
    name: "Analytics Engineer",
    types: ["data"],
    focus: { models: 1, data: 5, interface: 2, infrastructure: 2, people: 3 },
    tools: ["SQL", "dbt", "BigQuery", "Snowflake", "Looker", "Git"],
  },
  {
    id: "product-engineer",
    name: "Product Engineer",
    types: ["product"],
    focus: { models: 2, data: 2, interface: 4, infrastructure: 2, people: 4 },
    tools: ["TypeScript", "React", "Node.js", "PostgreSQL", "Feature flags", "PostHog"],
  },
  {
    id: "full-stack-engineer",
    name: "Full-stack Engineer",
    types: ["product"],
    focus: { models: 1, data: 2, interface: 4, infrastructure: 3, people: 2 },
    tools: ["TypeScript", "React", "Node.js", "Python", "PostgreSQL", "Docker"],
  },
  {
    id: "frontend-engineer",
    name: "Frontend Engineer",
    types: ["product"],
    focus: { models: 1, data: 1, interface: 5, infrastructure: 1, people: 3 },
    tools: ["TypeScript", "React", "Next.js", "CSS", "Figma", "Playwright"],
  },
  {
    id: "backend-engineer",
    name: "Backend Engineer",
    types: ["product", "cloud"],
    focus: { models: 1, data: 3, interface: 1, infrastructure: 4, people: 1 },
    tools: ["Java", "Go", "Python", "Node.js", "PostgreSQL", "Redis"],
  },
  {
    id: "cloud-engineer",
    name: "Cloud Engineer",
    types: ["cloud"],
    focus: { models: 1, data: 1, interface: 1, infrastructure: 5, people: 1 },
    tools: ["AWS", "Google Cloud", "Azure", "Terraform", "Kubernetes", "Linux"],
  },
];

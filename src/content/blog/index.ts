import { aiEraEngineer } from "./ai-era-engineer";
import { forwardDeployedEngineer } from "./forward-deployed-engineer";
import { roleBrief } from "./role-brief";
import type { Post } from "./types";

/** Shown in this order: newest first. */
export const posts: Post[] = [roleBrief, aiEraEngineer, forwardDeployedEngineer];

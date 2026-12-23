import { aiFluency } from "./ai-fluency";
import { aiInterviewers } from "./ai-interviewers";
import { atsDataHygiene } from "./ats-data-hygiene";
import { choosingAnAts } from "./choosing-an-ats";
import { forwardDeployedEngineer } from "./forward-deployed-engineer";
import { hiringFeasibility } from "./hiring-feasibility";
import { interviewToEncounter } from "./interview-to-encounter";
import { jev } from "./jev";
import { recruitingAgencies } from "./recruiting-agencies";
import { recruitingWithBots } from "./recruiting-with-bots";
import { salaryNegotiation } from "./salary-negotiation";
import { sevenAgents } from "./seven-agents";
import { stepZero } from "./step-zero";
import { timeToHire } from "./time-to-hire";
import type { Post } from "./types";

/** Shown in this order: newest first. */
export const posts: Post[] = [
  recruitingAgencies,
  recruitingWithBots,
  jev,
  aiInterviewers,
  forwardDeployedEngineer,
  sevenAgents,
  timeToHire,
  atsDataHygiene,
  interviewToEncounter,
  choosingAnAts,
  salaryNegotiation,
  hiringFeasibility,
  aiFluency,
  stepZero,
];

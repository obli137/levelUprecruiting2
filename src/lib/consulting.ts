import { consultingEn } from "@/content/consulting/en";
import { consultingEs } from "@/content/consulting/es";
import type { ProgramId } from "@/content/consulting/types";
import type { Locale } from "@/content/types";

const consulting = { en: consultingEn, es: consultingEs };

/** In the order they are shown. */
export const programIds: ProgramId[] = ["diagnosis", "sprint", "implementation"];

export const consultingPath = (locale: Locale) =>
  locale === "en" ? "/consulting" : "/es/consultoria";

export const programPath = (locale: Locale, id: ProgramId) =>
  `${consultingPath(locale)}/${consulting[locale].programs[id].slug}`;

export const findProgram = (locale: Locale, slug: string) =>
  programIds.find((id) => consulting[locale].programs[id].slug === slug);

export const programParams = (locale: Locale) =>
  programIds.map((id) => ({ slug: consulting[locale].programs[id].slug }));

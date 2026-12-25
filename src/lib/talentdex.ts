import { roles } from "@/content/talentdex";
import type { RoleId } from "@/content/talentdex/types";
import type { Locale } from "@/content/types";

export const talentDexPath = (locale: Locale) => (locale === "en" ? "/talentdex" : "/es/talentdex");
export const rolePath = (locale: Locale, id: RoleId) => `${talentDexPath(locale)}/${id}`;

export const findRole = (slug: string) => roles.find((role) => role.id === slug);

/** The slugs are the same in both languages. */
export const roleParams = () => roles.map((role) => ({ slug: role.id }));

/** "001", as shown on each entry. */
export const roleNumber = (index: number) => String(index + 1).padStart(3, "0");

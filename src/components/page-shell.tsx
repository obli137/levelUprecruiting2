import type { ReactNode } from "react";
import type { HomeContent, Locale } from "@/content/types";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

/** Header and footer around the inner pages. */
export function PageShell({ content, languagePaths, children }: {
  content: HomeContent;
  languagePaths: Record<Locale, string>;
  children: ReactNode;
}) {
  return (
    <>
      <SiteHeader content={content} languagePaths={languagePaths} />
      <main>{children}</main>
      <SiteFooter content={content} />
    </>
  );
}

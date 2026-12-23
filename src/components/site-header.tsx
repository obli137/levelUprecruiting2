import Image from "next/image";
import Link from "next/link";
import type { HomeContent, Locale } from "@/content/types";
import { aboutPath, blogPath, homePath } from "@/lib/blog";
import { whatsappUrl } from "@/lib/site";
import { ButtonLink, Container } from "./ui";

export function SiteHeader({
  content,
  languagePaths = { en: homePath("en"), es: homePath("es") },
}: {
  content: HomeContent;
  /** Where the language selector leads: the same page in each language. */
  languagePaths?: Record<Locale, string>;
}) {
  const { locale, nav } = content;
  const home = homePath(locale);
  const otherLanguage = "text-muted underline";

  return (
    <header className="border-b border-line bg-bg">
      <Container className="flex h-[76px] items-center gap-7 max-sm:gap-3">
        <a href={`${home}#top`} className="flex-none">
          <Image
            src="/img/logo.svg"
            alt="levelUp"
            width={152}
            height={40}
            loading="eager"
            className="h-10 w-auto max-w-none max-sm:h-7"
          />
        </a>
        <nav className="ml-auto flex gap-[26px] text-[15px] font-medium whitespace-nowrap text-text max-[1040px]:hidden">
          <a href={`${home}#how`}>{nav.how}</a>
          <a href={`${home}#roles`}>{nav.roles}</a>
          <a href={`${home}#pricing`}>{nav.pricing}</a>
          <Link href={aboutPath(locale)}>{nav.about}</Link>
          <a href={`${home}#more`}>{nav.more}</a>
          <Link href={blogPath(locale)}>{nav.blog}</Link>
        </nav>
        <div className="ml-auto flex items-center gap-3.5">
          <span className="text-[13px] font-semibold whitespace-nowrap text-violet">
            {locale === "en" ? "EN" : <Link href={languagePaths.en} className={otherLanguage}>EN</Link>}
            {" · "}
            {locale === "es" ? "ES" : <Link href={languagePaths.es} className={otherLanguage}>ES</Link>}
          </span>
          <ButtonLink href={whatsappUrl} compact>
            {/* The full label doesn't fit on one line on phones. */}
            <span className="max-sm:hidden">{content.contactCta}</span>
            <span className="sm:hidden">WhatsApp</span>
          </ButtonLink>
        </div>
      </Container>
    </header>
  );
}

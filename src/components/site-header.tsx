import Image from "next/image";
import Link from "next/link";
import type { HomeContent, Locale } from "@/content/types";
import { aboutPath, blogPath, homePath } from "@/lib/blog";
import { bookingUrl } from "@/lib/site";
import { ButtonLink, Container, Wordmark } from "./ui";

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
      <Container className="flex h-[76px] items-center gap-7">
        <a href={`${home}#top`} className="flex items-center gap-2.5">
          <Image
            src="/img/cta-emblem.webp"
            alt={content.emblemAlt}
            width={44}
            height={44}
            loading="eager"
            className="size-11 max-w-none object-cover"
          />
          <Wordmark />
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
          <span className="text-[13px] font-semibold text-violet">
            {locale === "en" ? "EN" : <Link href={languagePaths.en} className={otherLanguage}>EN</Link>}
            {" · "}
            {locale === "es" ? "ES" : <Link href={languagePaths.es} className={otherLanguage}>ES</Link>}
          </span>
          <ButtonLink href={bookingUrl} compact>
            {content.bookCta}
          </ButtonLink>
        </div>
      </Container>
    </header>
  );
}

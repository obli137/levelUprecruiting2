import Image from "next/image";
import Link from "next/link";
import type { HomeContent } from "@/content/types";
import { bookingUrl } from "@/lib/site";
import { ButtonLink, Container, Wordmark } from "./ui";

export function SiteHeader({ content }: { content: HomeContent }) {
  const { locale, nav } = content;
  const otherLanguage = "text-muted underline";

  return (
    <header className="border-b border-line bg-bg">
      <Container className="flex h-[76px] items-center gap-7">
        <a href="#top" className="flex items-center gap-2.5">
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
        <nav className="ml-auto flex gap-[26px] text-[15px] font-medium text-text max-[900px]:hidden">
          <a href="#how">{nav.how}</a>
          <a href="#roles">{nav.roles}</a>
          <a href="#pricing">{nav.pricing}</a>
          <a href="#about">{nav.about}</a>
          <a href="#more">{nav.more}</a>
        </nav>
        <div className="ml-auto flex items-center gap-3.5">
          <span className="text-[13px] font-semibold text-violet">
            {locale === "en" ? "EN" : <Link href="/" className={otherLanguage}>EN</Link>}
            {" · "}
            {locale === "es" ? "ES" : <Link href="/es" className={otherLanguage}>ES</Link>}
          </span>
          <ButtonLink href={bookingUrl} compact>
            {content.bookCta}
          </ButtonLink>
        </div>
      </Container>
    </header>
  );
}

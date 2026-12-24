import Image from "next/image";
import Link from "next/link";
import type { HomeContent, Locale } from "@/content/types";
import { aboutPath, blogPath, homePath } from "@/lib/blog";
import { whatsappUrl } from "@/lib/site";
import { MobileMenu } from "./mobile-menu";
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
  const links = [
    { label: nav.how, href: `${home}#how` },
    { label: nav.roles, href: `${home}#roles` },
    { label: nav.pricing, href: `${home}#pricing` },
    { label: nav.about, href: aboutPath(locale) },
    { label: nav.more, href: `${home}#more` },
    { label: nav.blog, href: blogPath(locale) },
  ];

  return (
    <header className="relative border-b border-line bg-bg">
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
        <nav className="ml-auto flex gap-[26px] text-[15px] font-medium whitespace-nowrap text-text max-[1140px]:hidden">
          {links.map(({ label, href }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3.5 max-sm:gap-2">
          <LanguageLinks
            locale={locale}
            paths={languagePaths}
            className="text-[13px] max-sm:hidden"
          />
          {/* Phones only have room for the short label, and the narrowest for none. */}
          <div className="max-[350px]:hidden">
            <ButtonLink href={whatsappUrl} compact>
              <span className="max-sm:hidden">{content.contactCta}</span>
              <span className="sm:hidden">WhatsApp</span>
            </ButtonLink>
          </div>
          <MobileMenu links={links} openLabel={nav.openMenu} closeLabel={nav.closeMenu}>
            <LanguageLinks
              locale={locale}
              paths={languagePaths}
              className="border-t border-line py-3 text-[15px] sm:hidden"
            />
          </MobileMenu>
        </div>
      </Container>
    </header>
  );
}

function LanguageLinks({ locale, paths, className }: {
  locale: Locale;
  paths: Record<Locale, string>;
  className: string;
}) {
  const other = "text-muted underline";
  return (
    <div className={`font-semibold whitespace-nowrap text-violet ${className}`}>
      {locale === "en" ? "EN" : <Link href={paths.en} className={other}>EN</Link>}
      {" · "}
      {locale === "es" ? "ES" : <Link href={paths.es} className={other}>ES</Link>}
    </div>
  );
}

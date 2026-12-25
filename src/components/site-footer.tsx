import Link from "next/link";
import type { HomeContent } from "@/content/types";
import { aboutPath, blogPath } from "@/lib/blog";
import { talentDexPath } from "@/lib/talentdex";
import { Container, Wordmark } from "./ui";

const linkStyle =
  "inline-flex min-h-11 items-center font-semibold text-on-violet hover:text-cyan";

export function SiteFooter({ content }: { content: HomeContent }) {
  return (
    <footer className="bg-ink py-10 text-[14px] text-on-ink-muted">
      <Container className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <Wordmark onDark />
        <span>{content.footer.tagline}</span>
        <Link href={aboutPath(content.locale)} className={linkStyle}>
          {content.nav.about}
        </Link>
        <Link href={talentDexPath(content.locale)} className={linkStyle}>
          {content.talentDex.title}
        </Link>
        <Link href={blogPath(content.locale)} className={linkStyle}>
          {content.nav.blog}
        </Link>
        <span className="ml-auto">© 2026 levelUp · hrlevel-up.com</span>
      </Container>
    </footer>
  );
}

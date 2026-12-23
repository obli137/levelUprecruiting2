import Link from "next/link";
import type { ReactNode } from "react";
import { posts } from "@/content/blog";
import type { Block, Post } from "@/content/blog/types";
import type { HomeContent, Locale } from "@/content/types";
import { blogPath, formatDate, postPath } from "@/lib/blog";
import { bookingUrl } from "@/lib/site";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { ButtonLink, Container, Eyebrow, SectionTitle } from "./ui";

const titleStyle = "font-display text-[clamp(34px,4.4vw,52px)] leading-[1.1] font-bold tracking-[-1.2px]";

function BlogShell({ content, languagePaths, children }: {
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

export function BlogIndex({ content }: { content: HomeContent }) {
  const { blog, locale } = content;
  return (
    <BlogShell content={content} languagePaths={{ en: blogPath("en"), es: blogPath("es") }}>
      <section className="pt-18 pb-24">
        <Container>
          <Eyebrow>{blog.eyebrow}</Eyebrow>
          <h1 className={`mb-4 max-w-[760px] ${titleStyle}`}>{blog.title}</h1>
          <p className="max-w-[600px] text-[19px] text-muted">{blog.lead}</p>
          <ul className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
            {posts.map((post) => (
              <PostCard key={post.en.slug} post={post} locale={locale} cta={blog.readCta} />
            ))}
          </ul>
        </Container>
      </section>
    </BlogShell>
  );
}

function PostCard({ post, locale, cta }: { post: Post; locale: Locale; cta: string }) {
  const { slug, title, excerpt } = post[locale];
  return (
    <li className="group relative flex flex-col rounded-card border border-line bg-surface p-7 hover:border-lavender">
      <PostDate date={post.date} locale={locale} />
      <h2 className="mt-3 mb-2 font-display text-[22px] leading-[1.25] font-bold">
        {/* The link covers the whole card. */}
        <Link href={postPath(locale, slug)} className="after:absolute after:inset-0 after:rounded-card">
          {title}
        </Link>
      </h2>
      <p className="mb-[18px] text-[15px] text-muted">{excerpt}</p>
      <span aria-hidden className="mt-auto text-[15px] font-semibold text-teal group-hover:text-violet">
        {cta}
      </span>
    </li>
  );
}

export function BlogPost({ content, post }: { content: HomeContent; post: Post }) {
  const { blog, closing, locale } = content;
  const { title, excerpt, body } = post[locale];
  return (
    <BlogShell
      content={content}
      languagePaths={{ en: postPath("en", post.en.slug), es: postPath("es", post.es.slug) }}
    >
      <article className="pt-12 pb-18">
        <Container narrow>
          <Link
            href={blogPath(locale)}
            className="inline-flex min-h-11 items-center text-[15px] font-semibold text-teal hover:text-violet"
          >
            {blog.backCta}
          </Link>
          <h1 className={`mt-4 mb-5 ${titleStyle}`}>{title}</h1>
          <p className="mb-5 max-w-[680px] text-[19px] text-muted">{excerpt}</p>
          <PostDate date={post.date} locale={locale} />
          <div className="mt-9 max-w-[680px] border-t border-line pt-9 text-[17px] leading-[1.7] text-text">
            {body.map((block, index) => (
              <PostBlock key={index} block={block} />
            ))}
          </div>
        </Container>
      </article>
      <section className="pb-24">
        <Container narrow>
          <div className="rounded-2xl border border-line bg-surface p-10 max-sm:p-7">
            <SectionTitle>{closing.title}</SectionTitle>
            <p className="mb-6 text-[17px] text-muted">{closing.text}</p>
            <ButtonLink href={bookingUrl}>{content.bookCta}</ButtonLink>
          </div>
        </Container>
      </section>
    </BlogShell>
  );
}

function PostBlock({ block }: { block: Block }) {
  if (typeof block === "string") return <p className="mb-5">{block}</p>;
  if ("heading" in block) {
    return (
      <h2 className="mt-10 mb-3 font-display text-[25px] leading-[1.25] font-semibold tracking-[-0.5px] text-ink">
        {block.heading}
      </h2>
    );
  }
  return (
    <ul className="mb-5 list-disc space-y-2 pl-5 marker:text-teal">
      {block.list.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function PostDate({ date, locale }: { date: string; locale: Locale }) {
  return (
    <time dateTime={date} className="text-[13px] font-medium text-subtle">
      {formatDate(date, locale)}
    </time>
  );
}

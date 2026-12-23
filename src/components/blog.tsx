import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Markdown, { type Components } from "react-markdown";
import { posts } from "@/content/blog";
import { topics, type Post, type Topic } from "@/content/blog/types";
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
      <section className="group/blog pt-18 pb-24">
        <Container>
          <Eyebrow>{blog.eyebrow}</Eyebrow>
          <h1 className={`mb-4 max-w-[760px] ${titleStyle}`}>{blog.title}</h1>
          <p className="max-w-[600px] text-[19px] text-muted">{blog.lead}</p>
          <TopicFilter blog={blog} />
          <ul className="mt-8 grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-5">
            {posts.map((post, index) => (
              <PostCard
                key={post.en.slug}
                post={post}
                locale={locale}
                cta={blog.readCta}
                eagerCover={index < 3}
              />
            ))}
          </ul>
        </Container>
      </section>
    </BlogShell>
  );
}

/**
 * Radio buttons that filter the list with CSS alone, so the page needs no
 * client JavaScript. Each class hides a card when that topic is selected; a
 * card gets the classes of the topics it does not have.
 */
const hiddenWhen: Record<Topic, string> = {
  ai: "group-has-[[value=ai]:checked]/blog:hidden",
  process: "group-has-[[value=process]:checked]/blog:hidden",
  interviews: "group-has-[[value=interviews]:checked]/blog:hidden",
  roles: "group-has-[[value=roles]:checked]/blog:hidden",
};

function TopicFilter({ blog }: { blog: HomeContent["blog"] }) {
  const options = [
    { value: "all", label: blog.allTopics, count: posts.length },
    ...topics.map((topic) => ({
      value: topic,
      label: blog.topics[topic],
      count: posts.filter((post) => post.topics.includes(topic)).length,
    })),
  ];
  return (
    <fieldset className="mt-10">
      <legend className="sr-only">{blog.filterLabel}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map(({ value, label, count }) => (
          <label
            key={value}
            className="relative inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-line bg-surface px-4 text-[15px] font-medium text-text hover:border-lavender has-checked:border-violet has-checked:bg-violet has-checked:text-on-violet has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-teal"
          >
            <input
              type="radio"
              name="topic"
              value={value}
              defaultChecked={value === "all"}
              className="peer sr-only"
            />
            {label}
            <span className="text-[13px] text-subtle peer-checked:text-on-violet-muted">{count}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function PostCard({ post, locale, cta, eagerCover }: {
  post: Post;
  locale: Locale;
  cta: string;
  eagerCover: boolean;
}) {
  const { slug, title, excerpt } = post[locale];
  const hidden = topics.filter((topic) => !post.topics.includes(topic)).map((topic) => hiddenWhen[topic]);
  return (
    <li
      className={`group relative flex flex-col overflow-hidden rounded-card border border-line bg-surface hover:border-lavender ${hidden.join(" ")}`}
    >
      <PostCover src={post.cover} eager={eagerCover} className="border-b border-line" />
      <div className="flex grow flex-col p-7">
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
      </div>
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
          <PostCover src={post.cover} eager className="mt-8 rounded-card border border-line" />
          <div className="mt-9 max-w-[680px] text-[17px] leading-[1.7] text-text">
            <Markdown components={markdownStyles}>{body}</Markdown>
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

function PostCover({ src, eager, className }: { src: string; eager: boolean; className: string }) {
  return (
    <Image
      src={src}
      alt=""
      width={1200}
      height={630}
      loading={eager ? "eager" : "lazy"}
      className={`h-auto w-full ${className}`}
    />
  );
}

const headingStyle = "font-display text-ink first:mt-0";

const markdownStyles: Components = {
  h2: ({ children }) => (
    <h2 className={`mt-11 mb-3 text-[25px] leading-[1.25] font-semibold tracking-[-0.5px] ${headingStyle}`}>
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className={`mt-8 mb-2 text-[20px] leading-[1.3] font-semibold ${headingStyle}`}>{children}</h3>
  ),
  p: ({ children }) => <p className="mb-5">{children}</p>,
  ul: ({ children }) => (
    <ul className="mb-5 list-disc space-y-2 pl-5 marker:text-teal">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-5 list-decimal space-y-2 pl-6 marker:font-medium marker:text-brass">
      {children}
    </ol>
  ),
  strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
  a: ({ href, children }) => (
    <a href={href} className="break-words text-teal underline underline-offset-2 hover:text-violet">
      {children}
    </a>
  ),
  blockquote: ({ children }) => (
    <blockquote className="mb-5 border-l-2 border-lavender pl-5 text-muted [&>p:last-child]:mb-0">
      {children}
    </blockquote>
  ),
};

function PostDate({ date, locale }: { date: string; locale: Locale }) {
  return (
    <time dateTime={date} className="text-[13px] font-medium text-subtle">
      {formatDate(date, locale)}
    </time>
  );
}

import { notFound } from "next/navigation";
import { BlogPost } from "@/components/blog";
import { en } from "@/content/en";
import { findPost, postParams } from "@/lib/blog";
import { postMetadata } from "@/lib/metadata";

export const ensureStatic = "navigation";

export const generateStaticParams = () => postParams("en");

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const post = findPost("en", (await params).slug);
  return post ? postMetadata(en, post) : {};
}

export default async function Page({ params }: PageProps<"/blog/[slug]">) {
  const post = findPost("en", (await params).slug);
  if (!post) notFound();
  return <BlogPost content={en} post={post} />;
}

import { notFound } from "next/navigation";
import { BlogPost } from "@/components/blog";
import { es } from "@/content/es";
import { findPost, postParams } from "@/lib/blog";
import { postMetadata } from "@/lib/metadata";

export const ensureStatic = "navigation";

export const generateStaticParams = () => postParams("es");

export async function generateMetadata({ params }: PageProps<"/es/blog/[slug]">) {
  const post = findPost("es", (await params).slug);
  return post ? postMetadata(es, post) : {};
}

export default async function Page({ params }: PageProps<"/es/blog/[slug]">) {
  const post = findPost("es", (await params).slug);
  if (!post) notFound();
  return <BlogPost content={es} post={post} />;
}

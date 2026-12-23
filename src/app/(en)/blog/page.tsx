import { BlogIndex } from "@/components/blog";
import { en } from "@/content/en";
import { blogMetadata } from "@/lib/metadata";

export const metadata = blogMetadata(en);

export default function Page() {
  return <BlogIndex content={en} />;
}

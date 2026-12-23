import { BlogIndex } from "@/components/blog";
import { es } from "@/content/es";
import { blogMetadata } from "@/lib/metadata";

export const metadata = blogMetadata(es);

export default function Page() {
  return <BlogIndex content={es} />;
}

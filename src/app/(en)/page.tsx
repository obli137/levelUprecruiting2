import { HomePage } from "@/components/home-page";
import { en } from "@/content/en";
import { homeMetadata } from "@/lib/metadata";

export const metadata = homeMetadata(en);

export default function Page() {
  return <HomePage content={en} />;
}

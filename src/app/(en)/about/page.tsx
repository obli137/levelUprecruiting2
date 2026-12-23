import { AboutPage } from "@/components/about-page";
import { en } from "@/content/en";
import { aboutMetadata } from "@/lib/metadata";

export const metadata = aboutMetadata(en);

export default function Page() {
  return <AboutPage content={en} />;
}

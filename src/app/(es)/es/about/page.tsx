import { AboutPage } from "@/components/about-page";
import { es } from "@/content/es";
import { aboutMetadata } from "@/lib/metadata";

export const metadata = aboutMetadata(es);

export default function Page() {
  return <AboutPage content={es} />;
}

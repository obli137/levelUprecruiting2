import { HomePage } from "@/components/home-page";
import { es } from "@/content/es";
import { homeMetadata } from "@/lib/metadata";

export const metadata = homeMetadata(es);

export default function Page() {
  return <HomePage content={es} />;
}

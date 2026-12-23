import { ConsultingPage } from "@/components/consulting";
import { es } from "@/content/es";
import { consultingMetadata } from "@/lib/metadata";

export const metadata = consultingMetadata(es);

export default function Page() {
  return <ConsultingPage content={es} />;
}

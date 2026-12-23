import { ConsultingPage } from "@/components/consulting";
import { en } from "@/content/en";
import { consultingMetadata } from "@/lib/metadata";

export const metadata = consultingMetadata(en);

export default function Page() {
  return <ConsultingPage content={en} />;
}

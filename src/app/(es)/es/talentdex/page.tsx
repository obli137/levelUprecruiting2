import { TalentDexPage } from "@/components/talentdex";
import { es } from "@/content/es";
import { talentDexMetadata } from "@/lib/metadata";

export const metadata = talentDexMetadata(es);

export default function Page() {
  return <TalentDexPage content={es} />;
}

import { TalentDexPage } from "@/components/talentdex";
import { en } from "@/content/en";
import { talentDexMetadata } from "@/lib/metadata";

export const metadata = talentDexMetadata(en);

export default function Page() {
  return <TalentDexPage content={en} />;
}

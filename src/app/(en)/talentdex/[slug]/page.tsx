import { notFound } from "next/navigation";
import { RolePage } from "@/components/talentdex";
import { en } from "@/content/en";
import { roleMetadata } from "@/lib/metadata";
import { findRole, roleParams } from "@/lib/talentdex";

export const ensureStatic = "navigation";

export const generateStaticParams = roleParams;

export async function generateMetadata({ params }: PageProps<"/talentdex/[slug]">) {
  const role = findRole((await params).slug);
  return role ? roleMetadata(en, role) : {};
}

export default async function Page({ params }: PageProps<"/talentdex/[slug]">) {
  const role = findRole((await params).slug);
  if (!role) notFound();
  return <RolePage content={en} role={role} />;
}

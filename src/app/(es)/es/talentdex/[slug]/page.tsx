import { notFound } from "next/navigation";
import { RolePage } from "@/components/talentdex";
import { es } from "@/content/es";
import { roleMetadata } from "@/lib/metadata";
import { findRole, roleParams } from "@/lib/talentdex";

export const ensureStatic = "navigation";

export const generateStaticParams = roleParams;

export async function generateMetadata({ params }: PageProps<"/es/talentdex/[slug]">) {
  const role = findRole((await params).slug);
  return role ? roleMetadata(es, role) : {};
}

export default async function Page({ params }: PageProps<"/es/talentdex/[slug]">) {
  const role = findRole((await params).slug);
  if (!role) notFound();
  return <RolePage content={es} role={role} />;
}

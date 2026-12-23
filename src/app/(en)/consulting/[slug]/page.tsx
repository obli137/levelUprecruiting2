import { notFound } from "next/navigation";
import { ProgramPage } from "@/components/consulting";
import { en } from "@/content/en";
import { findProgram, programParams } from "@/lib/consulting";
import { programMetadata } from "@/lib/metadata";

export const ensureStatic = "navigation";

export const generateStaticParams = () => programParams("en");

export async function generateMetadata({ params }: PageProps<"/consulting/[slug]">) {
  const id = findProgram("en", (await params).slug);
  return id ? programMetadata(en, id) : {};
}

export default async function Page({ params }: PageProps<"/consulting/[slug]">) {
  const id = findProgram("en", (await params).slug);
  if (!id) notFound();
  return <ProgramPage content={en} id={id} />;
}

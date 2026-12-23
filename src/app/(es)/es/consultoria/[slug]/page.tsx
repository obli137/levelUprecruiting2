import { notFound } from "next/navigation";
import { ProgramPage } from "@/components/consulting";
import { es } from "@/content/es";
import { findProgram, programParams } from "@/lib/consulting";
import { programMetadata } from "@/lib/metadata";

export const ensureStatic = "navigation";

export const generateStaticParams = () => programParams("es");

export async function generateMetadata({ params }: PageProps<"/es/consultoria/[slug]">) {
  const id = findProgram("es", (await params).slug);
  return id ? programMetadata(es, id) : {};
}

export default async function Page({ params }: PageProps<"/es/consultoria/[slug]">) {
  const id = findProgram("es", (await params).slug);
  if (!id) notFound();
  return <ProgramPage content={es} id={id} />;
}

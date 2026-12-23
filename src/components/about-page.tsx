import Image from "next/image";
import type { HomeContent } from "@/content/types";
import { aboutPath } from "@/lib/blog";
import { linkedinUrl } from "@/lib/site";
import { ClosingCard } from "./closing-card";
import { PageShell } from "./page-shell";
import { Container, Eyebrow, pageTitleStyle, SectionTitle } from "./ui";

type AboutContent = HomeContent["aboutPage"];

export function AboutPage({ content }: { content: HomeContent }) {
  const { aboutPage } = content;
  return (
    <PageShell content={content} languagePaths={{ en: aboutPath("en"), es: aboutPath("es") }}>
      <section className="pt-18 pb-16">
        <Container>
          <Eyebrow>{aboutPage.eyebrow}</Eyebrow>
          <h1 className={`mb-4 max-w-[760px] ${pageTitleStyle}`}>{aboutPage.title}</h1>
          <p className="max-w-[640px] text-[19px] text-muted">{aboutPage.lead}</p>
        </Container>
      </section>
      <Founder
        founder={aboutPage.founder}
        photoAlt={content.about.photoAlt}
        photoCaption={aboutPage.photoCaption}
      />
      <Team team={aboutPage.team} />
      <ClosingCard closing={aboutPage.closing} cta={content.contactCta} />
    </PageShell>
  );
}

function Founder({ founder, photoAlt, photoCaption }: {
  founder: AboutContent["founder"];
  photoAlt: string;
  photoCaption: string;
}) {
  return (
    <section className="pb-24">
      <Container className="flex flex-wrap items-center gap-14">
        <figure className="min-w-0 flex-[0_1_380px] max-sm:flex-[1_1_100%]">
          <Image
            src="/img/mariano.webp"
            alt={photoAlt}
            width={680}
            height={850}
            className="aspect-[4/5] h-auto w-full rounded-xl object-cover"
          />
          <figcaption className="mt-3 text-[13px] text-subtle">{photoCaption}</figcaption>
        </figure>
        <div className="min-w-0 flex-[1_1_420px]">
          <Eyebrow>{founder.eyebrow}</Eyebrow>
          <SectionTitle className="mb-2">
            <a href={linkedinUrl} className="hover:text-violet hover:underline">
              {founder.name}
            </a>
          </SectionTitle>
          <p className="mb-6 text-[15px] text-subtle">{founder.role}</p>
          {founder.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mb-4 text-[17px] text-muted">
              {paragraph}
            </p>
          ))}
          <ul className="mt-6 list-disc space-y-2 pl-5 text-[17px] text-text marker:text-teal">
            {founder.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

function Team({ team }: { team: AboutContent["team"] }) {
  return (
    <section className="mb-24 bg-bg-alt py-24">
      <Container>
        <SectionTitle>{team.title}</SectionTitle>
        <p className="mb-10 max-w-[600px] text-[17px] text-muted">{team.text}</p>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-5">
          {team.members.map((member) => (
            <li key={member.name} className="overflow-hidden rounded-card border border-line bg-surface">
              <Image
                src={member.image}
                alt={member.name}
                width={400}
                height={400}
                className="aspect-square h-auto w-full object-cover"
              />
              <div className="p-7">
                <p className="mb-1.5 text-[13px] font-medium text-teal">{member.role}</p>
                <h3 className="mb-2 font-display text-[22px] leading-[1.25] font-bold">{member.name}</h3>
                <p className="text-[15px] text-muted">{member.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

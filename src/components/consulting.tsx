import type { ProgramId } from "@/content/consulting/types";
import type { HomeContent } from "@/content/types";
import { consultingPath, programIds, programPath } from "@/lib/consulting";
import { whatsappUrl } from "@/lib/site";
import { ClosingCard } from "./closing-card";
import { FaqList } from "./faq-list";
import { PageShell } from "./page-shell";
import { ButtonLink, CardLink, Container, Eyebrow, pageTitleStyle, SectionTitle } from "./ui";

export function ConsultingPage({ content }: { content: HomeContent }) {
  const { consulting, locale } = content;
  return (
    <PageShell
      content={content}
      languagePaths={{ en: consultingPath("en"), es: consultingPath("es") }}
    >
      <section className="pt-18 pb-16">
        <Container>
          <Eyebrow>{consulting.eyebrow}</Eyebrow>
          <h1 className={`mb-4 max-w-[760px] ${pageTitleStyle}`}>
            {consulting.title} <span className="text-teal">{consulting.titleAccent}</span>
          </h1>
          <p className="max-w-[640px] text-[19px] text-muted">{consulting.lead}</p>
        </Container>
      </section>
      <section className="mb-24 bg-bg-alt py-24">
        <Container>
          <Eyebrow>{consulting.programsEyebrow}</Eyebrow>
          <SectionTitle className="mb-10">{consulting.programsTitle}</SectionTitle>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
            {programIds.map((id) => {
              const { name, card } = consulting.programs[id];
              return (
                <li
                  key={id}
                  className="flex flex-col rounded-card border border-line bg-surface p-7"
                >
                  <h3 className="mb-2 font-display text-[22px] leading-[1.25] font-bold">{name}</h3>
                  <p className="mb-5 text-[15px] text-muted">{card.audience}</p>
                  <p className="mb-2 text-[13px] font-medium text-teal">{card.format}</p>
                  <p className="mb-7 text-[15px] text-text">{card.deliverable}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3">
                    <ButtonLink href={whatsappUrl} compact>
                      {consulting.priceCta}
                    </ButtonLink>
                    <CardLink href={programPath(locale, id)} className="text-[15px]">
                      {consulting.programCta}
                    </CardLink>
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>
      <ClosingCard closing={consulting.closing} cta={consulting.priceCta} href={whatsappUrl} />
    </PageShell>
  );
}

export function ProgramPage({ content, id }: { content: HomeContent; id: ProgramId }) {
  const { consulting, locale } = content;
  const labels = consulting.program;
  const program = consulting.programs[id];
  return (
    <PageShell
      content={content}
      languagePaths={{ en: programPath("en", id), es: programPath("es", id) }}
    >
      <section className="pt-12 pb-16">
        <Container>
          <CardLink href={consultingPath(locale)} className="mb-8 inline-block text-[15px]">
            {labels.backCta}
          </CardLink>
          <Eyebrow>{labels.eyebrow}</Eyebrow>
          <h1 className={`mb-4 max-w-[760px] ${pageTitleStyle}`}>{program.name}</h1>
          <p className="mb-8 max-w-[640px] text-[19px] text-muted">{program.lead}</p>
          <dl className="mb-8 flex flex-wrap gap-x-12 gap-y-5">
            {[
              [labels.duration, program.duration],
              [labels.people, program.people],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-[14px] text-muted">{label}</dt>
                <dd className="font-display text-[20px] font-bold text-violet">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={whatsappUrl}>{consulting.priceCta}</ButtonLink>
            <ButtonLink href="#how-it-works" variant="secondary">
              {labels.howCta}
            </ButtonLink>
          </div>
        </Container>
      </section>
      <section className="pb-24">
        <Container className="flex flex-wrap gap-x-14 gap-y-12">
          <div className="min-w-0 flex-[1_1_320px]">
            <SectionTitle>{labels.audience}</SectionTitle>
            <p className="text-[17px] text-muted">{program.audience}</p>
          </div>
          <div className="min-w-0 flex-[1_1_420px]">
            <SectionTitle>{labels.scope}</SectionTitle>
            <ul className="list-disc space-y-2 pl-5 text-[17px] text-text marker:text-teal">
              {program.scope.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
      <section id="how-it-works" className="bg-bg-alt py-24">
        <Container>
          <SectionTitle className="mb-10">{labels.steps}</SectionTitle>
          <ol className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-5">
            {program.steps.map((step, index) => (
              <li key={step.title} className="rounded-card border border-line bg-surface p-7">
                <p className="mb-1 font-display font-bold text-brass">{`0${index + 1}`}</p>
                <h3 className="mb-2 font-display text-[21px] leading-[1.25] font-bold">
                  {step.title}
                </h3>
                <p className="text-[15px] text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <section className="pt-24">
        <Container narrow>
          <SectionTitle>{labels.deliverable}</SectionTitle>
          <p className="text-[19px] text-text">{program.deliverable}</p>
          {program.next && (
            <div className="mt-6">
              <p className="mb-2 text-[17px] text-muted">{program.next.text}</p>
              <CardLink href={programPath(locale, program.next.program)}>
                {program.next.cta}
              </CardLink>
            </div>
          )}
        </Container>
      </section>
      <section className="py-24">
        <Container narrow>
          <SectionTitle className="mb-6">{labels.faq}</SectionTitle>
          <FaqList items={program.faq} />
        </Container>
      </section>
      <ClosingCard closing={consulting.closing} cta={consulting.priceCta} href={whatsappUrl} />
    </PageShell>
  );
}

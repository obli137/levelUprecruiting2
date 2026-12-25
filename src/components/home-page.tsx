import Image from "next/image";
import type { HomeContent } from "@/content/types";
import { aboutPath } from "@/lib/blog";
import { whatsappUrl } from "@/lib/site";
import { talentDexPath } from "@/lib/talentdex";
import { ClientLogos } from "./client-logos";
import { FaqList } from "./faq-list";
import { HeroVisor } from "./hero-visor";
import { HowStory } from "./how-story";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { ButtonLink, CardLink, Container, Eyebrow, SectionTitle } from "./ui";

export function HomePage({ content }: { content: HomeContent }) {
  return (
    <>
      <SiteHeader content={content} />
      <main>
        <Hero content={content} />
        <ClientLogos label={content.clients.label} />
        <Roles content={content} />
        <HowItWorks how={content.how} />
        <Pricing pricing={content.pricing} />
        <About about={content.about} pageHref={aboutPath(content.locale)} />
        <MoreServices more={content.more} />
        <Faq faq={content.faq} />
        <Closing content={content} />
      </main>
      <SiteFooter content={content} />
    </>
  );
}

function Hero({ content }: { content: HomeContent }) {
  const { hero, contactCta } = content;
  return (
    <section id="top" className="pt-18 pb-16">
      <Container className="flex flex-wrap items-center gap-12">
        <div className="min-w-0 flex-[1_1_480px]">
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 className="mb-5 font-display text-balance text-[clamp(40px,5vw,62px)] leading-[1.05] font-bold tracking-[-1.5px]">
            {hero.title} <span className="block text-teal">{hero.titleAccent}</span>
          </h1>
          <p className="mb-8 max-w-[540px] text-[19px] text-muted">{hero.lead}</p>
          <div className="mb-10 flex flex-wrap gap-3">
            <ButtonLink href={whatsappUrl}>{contactCta}</ButtonLink>
            <ButtonLink href="#roles" variant="secondary">
              {hero.rolesCta}
            </ButtonLink>
          </div>
          <div className="flex flex-wrap gap-9">
            {hero.stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-[30px] font-bold text-violet">{stat.value}</div>
                <div className="text-[14px] text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="min-w-0 flex-[1_1_420px]">
          <HeroVisor>
            <Image
              src="/img/hero-visor.webp"
              alt={hero.imageAlt}
              width={1152}
              height={864}
              loading="eager"
              fetchPriority="high"
              className="aspect-[4/3] h-auto w-full object-cover"
            />
          </HeroVisor>
        </div>
      </Container>
    </section>
  );
}

function Roles({ content }: { content: HomeContent }) {
  const { roles, talentDex, locale } = content;
  return (
    <section id="roles" className="py-24">
      <Container>
        <Eyebrow>{roles.eyebrow}</Eyebrow>
        <SectionTitle className="mb-4 max-w-[640px]">{roles.title}</SectionTitle>
        <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5">
          {roles.items.map((role) => (
            <div key={role.title} className="rounded-card border border-line bg-surface p-7">
              <h3 className="mb-2 font-display text-[21px] font-bold">{role.title}</h3>
              <p className="mb-[18px] text-[15px] text-muted">{role.text}</p>
              <CardLink href={whatsappUrl} className="text-[15px]">
                {roles.cta}
              </CardLink>
            </div>
          ))}
        </div>
        <CardLink href={talentDexPath(locale)} className="mt-8 inline-block">
          {talentDex.homeCta}
        </CardLink>
      </Container>
    </section>
  );
}

function HowItWorks({ how }: Pick<HomeContent, "how">) {
  return (
    <section id="how" className="bg-bg-alt">
      <HowStory how={how}>
        <Container className="py-24">
          <Eyebrow>{how.eyebrow}</Eyebrow>
          <SectionTitle>{how.title}</SectionTitle>
          <div className="mt-10 flex flex-wrap gap-6">
            {how.steps.map((step, index) => (
              <div key={step.title} className="flex-[1_1_300px] rounded-lg bg-bg px-7 pt-2 pb-8">
                <Image
                  src={step.image}
                  alt={step.imageAlt}
                  width={200}
                  height={200}
                  className="mx-auto size-[200px]"
                />
                <p className="mb-1 font-display font-bold text-brass">{`0${index + 1}`}</p>
                <h3 className="mb-2 font-display text-[22px] font-bold">{step.title}</h3>
                <p className="text-[15px] text-muted">{step.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </HowStory>
    </section>
  );
}

function Pricing({ pricing }: Pick<HomeContent, "pricing">) {
  return (
    <section id="pricing" className="bg-violet py-24 text-on-violet">
      <Container className="flex flex-wrap items-start gap-12">
        <div className="flex-[1_1_380px]">
          <Eyebrow onViolet>{pricing.eyebrow}</Eyebrow>
          <SectionTitle>{pricing.title}</SectionTitle>
          <p className="max-w-[440px] text-[18px] text-on-violet-muted">{pricing.text}</p>
        </div>
        <div className="flex flex-[1_1_480px] flex-col gap-3.5">
          {pricing.items.map((item) => (
            <div
              key={item.text}
              className="flex items-baseline gap-5 rounded-card border border-violet-line px-6 py-[22px]"
            >
              <span className="min-w-18 font-display text-[28px] font-bold text-cyan">
                {item.value}
              </span>
              <span className="text-[#ede7f6]">{item.text}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function About({ about, pageHref }: Pick<HomeContent, "about"> & { pageHref: string }) {
  return (
    <section id="about" className="py-24">
      <Container className="flex flex-wrap items-center gap-14">
        <Image
          src="/img/mariano.webp"
          alt={about.photoAlt}
          width={680}
          height={850}
          className="aspect-[4/5] h-auto min-w-0 flex-[0_1_340px] rounded-xl object-cover max-sm:flex-[1_1_100%]"
        />
        <div className="min-w-0 flex-[1_1_420px]">
          <Eyebrow>{about.eyebrow}</Eyebrow>
          <SectionTitle>{about.title}</SectionTitle>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mb-4 text-[17px] text-muted last-of-type:mb-6">
              {paragraph}
            </p>
          ))}
          <div className="flex flex-wrap gap-x-7 gap-y-3">
            <CardLink href={whatsappUrl}>{about.cta}</CardLink>
            <CardLink href={pageHref}>{about.pageCta}</CardLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

function MoreServices({ more }: Pick<HomeContent, "more">) {
  return (
    <section id="more" className="bg-bg-alt py-18">
      <Container>
        <Eyebrow>{more.eyebrow}</Eyebrow>
        <h2 className="mb-7 font-display text-[28px] font-semibold tracking-[-0.5px]">
          {more.title}
        </h2>
        <div className="flex flex-wrap gap-4">
          {more.items.map((item) => (
            <div
              key={item.title}
              className="flex-[1_1_280px] rounded-card-sm border border-line bg-bg p-[22px]"
            >
              <h3 className="mb-1.5 text-[17px] font-semibold">{item.title}</h3>
              <p className="text-[15px] text-muted">{item.text}</p>
              {item.link && (
                <CardLink href={item.link.href} className="mt-3 inline-block text-[15px]">
                  {item.link.label}
                </CardLink>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Faq({ faq }: Pick<HomeContent, "faq">) {
  return (
    <section className="py-24">
      <Container narrow>
        <Eyebrow>{faq.eyebrow}</Eyebrow>
        <SectionTitle className="mb-6">{faq.title}</SectionTitle>
        <FaqList items={faq.items} />
      </Container>
    </section>
  );
}

function Closing({ content }: { content: HomeContent }) {
  return (
    <section id="contact" className="pb-24">
      <Container>
        <div className="flex flex-wrap items-center gap-8 rounded-2xl border border-line bg-surface p-12">
          <Image
            src="/img/cta-emblem.webp"
            alt={content.emblemAlt}
            width={180}
            height={180}
            className="size-[180px] flex-none rounded-lg"
          />
          <div className="min-w-0 flex-[1_1_360px]">
            <SectionTitle>{content.closing.title}</SectionTitle>
            <p className="mb-6 text-[17px] text-muted">{content.closing.text}</p>
            <ButtonLink href={whatsappUrl}>{content.contactCta}</ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { focusAreas, previewRoles, roles, roleTypes } from "@/content/talentdex";
import type { Role, RoleType, TalentDexContent } from "@/content/talentdex/types";
import type { HomeContent, Locale } from "@/content/types";
import { whatsappUrl } from "@/lib/site";
import { findRole, rolePath, roleNumber, talentDexPath } from "@/lib/talentdex";
import { ClosingCard } from "./closing-card";
import { PageShell } from "./page-shell";
import { RolePreview } from "./role-preview";
import { CardLink, Container, Eyebrow, pageTitleStyle, SectionTitle } from "./ui";

const typeStyle: Record<RoleType, string> = {
  ai: "border-teal bg-teal text-on-violet",
  data: "border-brass bg-brass text-on-violet",
  software: "border-violet-line bg-violet-line text-on-violet",
  cloud: "border-subtle bg-subtle text-on-violet",
  quality: "border-teal bg-bg text-teal",
  design: "border-lavender bg-lavender text-ink",
  product: "border-violet bg-violet text-on-violet",
  business: "border-brass bg-bg text-brass",
  leadership: "border-ink bg-ink text-on-violet",
};

/** Radio buttons that hide cards with CSS alone, as in the blog's topic filter. */
const hiddenWhen: Record<RoleType, string> = {
  ai: "group-has-[[value=ai]:checked]/dex:hidden",
  data: "group-has-[[value=data]:checked]/dex:hidden",
  software: "group-has-[[value=software]:checked]/dex:hidden",
  cloud: "group-has-[[value=cloud]:checked]/dex:hidden",
  quality: "group-has-[[value=quality]:checked]/dex:hidden",
  design: "group-has-[[value=design]:checked]/dex:hidden",
  product: "group-has-[[value=product]:checked]/dex:hidden",
  business: "group-has-[[value=business]:checked]/dex:hidden",
  leadership: "group-has-[[value=leadership]:checked]/dex:hidden",
};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan";

export function TalentDexPage({ content }: { content: HomeContent }) {
  const { talentDex: dex, locale } = content;
  return (
    <PageShell
      content={content}
      languagePaths={{ en: talentDexPath("en"), es: talentDexPath("es") }}
    >
      <section className="pt-18 pb-24">
        <Container>
          <Eyebrow>{dex.eyebrow}</Eyebrow>
          <h1 className={`mb-4 ${pageTitleStyle}`}>{dex.title}</h1>
          <p className="mb-10 max-w-[600px] text-[19px] text-muted">{dex.lead}</p>
          <Device label={`${roles.length} roles`} className="group/dex">
            <TypeFilter dex={dex} />
            <Screen className="p-4 max-sm:p-2.5">
              <ul className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-4 max-sm:grid-cols-2 max-sm:gap-2.5">
                {roles.map((role, index) => (
                  <RoleSlot key={role.id} role={role} index={index} dex={dex} locale={locale} />
                ))}
                <li className="relative flex flex-col items-center rounded-card-sm border border-dashed border-lavender p-4 text-center max-sm:p-3">
                  <Character id="unknown" className="w-40 max-sm:w-28" />
                  <h2 className="mt-3 font-display text-[18px] leading-[1.25] font-bold max-sm:text-[16px]">
                    {dex.unknown.title}
                  </h2>
                  <CardLink
                    href={whatsappUrl}
                    className="mt-1 text-[14px] after:absolute after:inset-0 after:rounded-card-sm"
                  >
                    {dex.unknown.cta}
                  </CardLink>
                </li>
              </ul>
            </Screen>
          </Device>
        </Container>
      </section>
      <ClosingCard closing={dex.closing} cta={content.contactCta} />
    </PageShell>
  );
}

/** The home page's section on roles: the device with a few of them, and the way to the rest. */
export function TalentDexPreview({ content }: { content: HomeContent }) {
  const { talentDex: dex, locale } = content;
  const slots = previewRoles.map((id) => {
    const { name } = findRole(id)!;
    const { summary, hireWhen, versus } = dex.roles[id];
    return {
      id,
      name,
      summary,
      href: rolePath(locale, id),
      details: [
        { title: dex.hireWhen, text: hireWhen },
        { title: dex.versus(findRole(versus.role)!.name), text: versus.text },
      ],
    };
  });
  return (
    <section id="roles" className="py-24">
      <Container className="max-sm:px-4">
        <div className="mb-10 max-sm:px-4">
          <Eyebrow>{dex.home.eyebrow}</Eyebrow>
          <SectionTitle className="mb-4 max-w-[720px]">{dex.home.title}</SectionTitle>
          <p className="max-w-[600px] text-[18px] text-muted">{dex.home.text}</p>
        </div>
        <Device label={`${roles.length} roles`}>
          <RolePreview slots={slots} openLabel={dex.home.open} />
          <Link
            href={talentDexPath(locale)}
            className={`mt-5 flex min-h-12 items-center justify-center rounded-md bg-cyan px-4 text-center text-[15px] font-semibold text-ink hover:bg-on-violet ${focusRing}`}
          >
            {dex.home.all(roles.length)}
          </Link>
        </Device>
      </Container>
    </section>
  );
}

function TypeFilter({ dex }: { dex: TalentDexContent }) {
  const options = [
    { value: "all", label: dex.allTypes },
    ...roleTypes.map((type) => ({ value: type, label: dex.types[type] })),
  ];
  return (
    <fieldset className="mb-4">
      <legend className="sr-only">{dex.filterLabel}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map(({ value, label }) => (
          <label
            key={value}
            className="relative inline-flex min-h-11 cursor-pointer items-center rounded-md border border-violet-line px-4 text-[15px] font-semibold text-on-violet hover:border-lavender has-checked:border-cyan has-checked:bg-cyan has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-cyan max-sm:px-3"
          >
            <input
              type="radio"
              name="type"
              value={value}
              defaultChecked={value === "all"}
              className="sr-only"
            />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function RoleSlot({ role, index, dex, locale }: {
  role: Role;
  index: number;
  dex: TalentDexContent;
  locale: Locale;
}) {
  const hidden = roleTypes.filter((type) => !role.types.includes(type)).map((type) => hiddenWhen[type]);
  return (
    <li
      className={`group/slot relative flex flex-col items-center rounded-card-sm border border-line bg-surface p-4 text-center hover:border-violet max-sm:p-3 ${hidden.join(" ")}`}
    >
      <span className="self-start font-display text-[14px] font-bold text-brass">
        {roleNumber(index)}
      </span>
      <Character
        id={role.id}
        className="w-40 group-hover/slot:motion-safe:animate-idle max-sm:w-28"
      />
      <h2 className="mt-3 mb-3 font-display text-[18px] leading-[1.25] font-bold max-sm:text-[16px]">
        {/* The link covers the whole card. */}
        <Link
          href={rolePath(locale, role.id)}
          className="after:absolute after:inset-0 after:rounded-card-sm focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-teal"
        >
          {role.name}
        </Link>
      </h2>
      <TypeChips types={role.types} dex={dex} className="mt-auto justify-center" />
    </li>
  );
}

export function RolePage({ content, role }: { content: HomeContent; role: Role }) {
  const { talentDex: dex, locale } = content;
  const entry = dex.roles[role.id];
  const index = roles.indexOf(role);
  const previous = roles[(index - 1 + roles.length) % roles.length];
  const next = roles[(index + 1) % roles.length];
  const versus = findRole(entry.versus.role)!;
  return (
    <PageShell
      content={content}
      languagePaths={{ en: rolePath("en", role.id), es: rolePath("es", role.id) }}
    >
      <section className="pt-10 pb-18">
        <Container className="max-sm:px-4">
          <Device label={`${roleNumber(index)} / ${roleNumber(roles.length - 1)}`}>
            <div className="grid grid-cols-[minmax(0,380px)_minmax(0,1fr)] gap-5 max-[960px]:grid-cols-1">
              {/* On small screens these sit in the grid themselves, so the focus chart can go last. */}
              <div className="flex flex-col gap-4 max-[960px]:contents">
                <Screen className="flex justify-center px-4 py-5">
                  <Character id={role.id} eager className="w-72 motion-safe:animate-idle max-sm:w-56" />
                </Screen>
                <div>
                  <h1 className="mb-3 font-display text-[clamp(26px,3vw,32px)] leading-[1.1] font-bold tracking-[-0.5px]">
                    {role.name}
                  </h1>
                  <TypeChips types={role.types} dex={dex} outlined />
                </div>
                <nav className="flex gap-2">
                  <DeviceButton href={rolePath(locale, previous.id)} label={`${dex.previous}: ${previous.name}`}>
                    <Arrow d="M15 5l-7 7 7 7" />
                  </DeviceButton>
                  <DeviceButton href={talentDexPath(locale)} grow>
                    {dex.back}
                  </DeviceButton>
                  <DeviceButton href={rolePath(locale, next.id)} label={`${dex.next}: ${next.name}`}>
                    <Arrow d="M9 5l7 7-7 7" />
                  </DeviceButton>
                </nav>
                <Focus role={role} dex={dex} />
              </div>
              <Screen className="p-8 max-sm:p-5">
                <p className="mb-7 text-[20px] leading-[1.5] font-medium text-ink max-sm:text-[18px]">
                  {entry.summary}
                </p>
                <EntryTitle>{dex.does}</EntryTitle>
                <ul className="mb-7 list-[square] space-y-1.5 pl-5 text-text marker:text-teal">
                  {entry.does.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>
                <div className="mb-7 grid grid-cols-2 gap-x-8 gap-y-7 max-sm:grid-cols-1">
                  <div>
                    <EntryTitle>{dex.result}</EntryTitle>
                    <p className="text-text">{entry.result}</p>
                  </div>
                  <div>
                    <EntryTitle>{dex.hireWhen}</EntryTitle>
                    <p className="text-text">{entry.hireWhen}</p>
                  </div>
                </div>
                <EntryTitle>{dex.tools}</EntryTitle>
                <ul className="mb-7 flex flex-wrap gap-2">
                  {role.tools.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-sm border border-line bg-surface px-2.5 py-1 text-[14px] font-medium text-text"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
                <EntryTitle>{dex.aliases}</EntryTitle>
                <p className="mb-7 text-text">{role.aliases.join(" · ")}</p>
                <div className="flex items-center gap-5 rounded-card-sm border border-line bg-surface p-5 max-sm:items-start max-sm:gap-3 max-sm:p-4">
                  <Character id={versus.id} className="w-24 flex-none max-sm:w-16" />
                  <div>
                    <EntryTitle>{dex.versus(versus.name)}</EntryTitle>
                    <p className="mb-2 text-[15px] text-text">{entry.versus.text}</p>
                    <CardLink href={rolePath(locale, versus.id)} className="text-[15px]">
                      {dex.versusCta(versus.name)}
                    </CardLink>
                  </div>
                </div>
              </Screen>
            </div>
          </Device>
        </Container>
      </section>
      <ClosingCard closing={dex.closing} cta={content.contactCta} />
    </PageShell>
  );
}

/** The violet case, with the visor from the logo as its lens. */
function Device({ label, className = "", children }: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`rounded-2xl bg-violet p-6 text-on-violet max-sm:p-4 ${className}`}>
      <div className="mb-5 flex items-center gap-3 border-b border-violet-line pb-4">
        <svg aria-hidden="true" viewBox="0 0 40 48" className="h-11 w-auto flex-none">
          <path d="M20 1L39 25 20 47 1 25z" className="fill-ink stroke-lavender" strokeWidth="1.5" />
          <path d="M20 11q11 8 11 14T20 39Q9 31 9 25t11-14z" className="fill-cyan" />
          <path d="M20 16q-6 5-6 9" className="fill-none stroke-on-violet" strokeWidth="2" />
        </svg>
        <span className="font-display text-[20px] font-bold tracking-[-0.3px]">
          Talent<span className="text-cyan">Dex</span>
        </span>
        <span className="ml-auto font-display text-[15px] font-bold text-on-violet-muted">{label}</span>
      </div>
      {children}
    </div>
  );
}

function Screen({ className, children }: { className: string; children: ReactNode }) {
  return (
    <div className="rounded-lg bg-ink p-2 text-ink">
      <div className={`h-full rounded-md bg-bg ${className}`}>{children}</div>
    </div>
  );
}

/** Decorative: the role's name is always next to it. */
function Character({ id, eager, className }: {
  id: Role["id"] | "unknown";
  eager?: boolean;
  className: string;
}) {
  return (
    <Image
      src={`/img/talentdex/${id}.webp`}
      alt=""
      width={640}
      height={640}
      loading={eager ? "eager" : "lazy"}
      className={`aspect-square h-auto ${className}`}
    />
  );
}

function TypeChips({ types, dex, outlined, className = "" }: {
  types: RoleType[];
  dex: TalentDexContent;
  outlined?: boolean;
  className?: string;
}) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {types.map((type) => (
        <li
          key={type}
          className={`rounded-sm border px-2 py-0.5 text-[13px] font-semibold ${typeStyle[type]} ${outlined ? "outline outline-lavender" : ""}`}
        >
          {dex.types[type]}
        </li>
      ))}
    </ul>
  );
}

function DeviceButton({ href, label, grow, children }: {
  href: string;
  label?: string;
  grow?: boolean;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={`inline-flex min-h-12 items-center justify-center rounded-md border border-lavender px-4 text-[15px] font-semibold hover:border-cyan hover:text-cyan ${focusRing} ${grow ? "grow" : "w-14"}`}
    >
      {children}
    </Link>
  );
}

function Arrow({ d }: { d: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-6 flex-none fill-none stroke-current stroke-2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}

function Focus({ role, dex }: { role: Role; dex: TalentDexContent }) {
  return (
    <div className="grow rounded-lg bg-ink p-5 max-[960px]:order-last">
      <h2 className="mb-4 font-display text-[17px] font-bold">{dex.focusTitle}</h2>
      <dl className="space-y-2.5">
        {focusAreas.map((area) => (
          <div key={area} className="flex items-center justify-between gap-3">
            <dt className="text-[14px] text-on-ink-muted">{dex.focusAreas[area]}</dt>
            <dd className="flex flex-none gap-1">
              <span className="sr-only">{dex.focusValue(role.focus[area])}</span>
              {[1, 2, 3, 4, 5].map((step) => (
                <span
                  key={step}
                  aria-hidden="true"
                  className={`h-3 w-6 ${step <= role.focus[area] ? "bg-cyan" : "bg-violet-line/50"}`}
                />
              ))}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-[13px] text-on-ink-muted">{dex.focusNote}</p>
    </div>
  );
}

function EntryTitle({ children }: { children: ReactNode }) {
  return <h2 className="mb-2 font-display text-[17px] leading-[1.3] font-bold text-violet">{children}</h2>;
}

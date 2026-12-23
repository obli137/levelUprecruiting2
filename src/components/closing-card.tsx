import { bookingUrl } from "@/lib/site";
import { ButtonLink, Container, SectionTitle } from "./ui";

/** Flat closing call to action for the inner pages. The home has its own, with the emblem. */
export function ClosingCard({ closing, cta, href = bookingUrl }: {
  closing: { title: string; text: string };
  cta: string;
  href?: string;
}) {
  return (
    <section className="pb-24">
      <Container narrow>
        <div className="rounded-2xl border border-line bg-surface p-10 max-sm:p-7">
          <SectionTitle>{closing.title}</SectionTitle>
          <p className="mb-6 text-[17px] text-muted">{closing.text}</p>
          <ButtonLink href={href}>{cta}</ButtonLink>
        </div>
      </Container>
    </section>
  );
}

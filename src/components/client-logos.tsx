import Image from "next/image";
import { clients } from "@/content/clients";
import { Container } from "./ui";

/** Looping logo strip in pure CSS. The second list only fills the loop, so it is hidden from
 * screen readers. Without motion (`prefers-reduced-motion`) it is a static, wrapping row. */
export function ClientLogos({ label }: { label: string }) {
  return (
    <section className="border-y border-line bg-surface py-7">
      <Container className="flex items-center gap-x-11 gap-y-5 max-[900px]:flex-col max-[900px]:items-stretch">
        <p className="flex-none text-[13px] font-medium text-subtle">{label}</p>
        <div className="group min-w-0 flex-1 overflow-hidden motion-safe:mask-x-from-[calc(100%-48px)] motion-safe:mask-x-to-100%">
          <div className="flex motion-safe:w-max motion-safe:animate-marquee motion-safe:group-hover:[animation-play-state:paused]">
            <LogoList />
            <LogoList duplicate />
          </div>
        </div>
      </Container>
    </section>
  );
}

function LogoList({ duplicate }: { duplicate?: boolean }) {
  return (
    <ul
      aria-hidden={duplicate}
      className={`flex items-center gap-x-14 gap-y-6 motion-safe:flex-none motion-safe:pr-14 motion-reduce:flex-wrap ${duplicate ? "motion-reduce:hidden" : ""}`}
    >
      {clients.map((client) => (
        <li key={client.name} className="flex-none">
          <Image
            src={client.logo}
            alt={duplicate ? "" : client.name}
            width={client.width}
            height={client.height}
            loading="eager"
            className={`max-w-none transition-[filter] hover:filter-none ${client.brighten ? "filter-[grayscale(1)_brightness(2.5)]" : "filter-[grayscale(1)]"}`}
          />
        </li>
      ))}
    </ul>
  );
}

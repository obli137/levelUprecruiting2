"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { HomeContent } from "@/content/types";
import { Container, Eyebrow, SectionTitle } from "./ui";

/** "How it works" told by a 3D scene that follows the scroll. `children` is the version with cards:
 * it replaces the scene without WebGL and, through the `story` variant in globals.css, for people
 * who prefer less motion, without JavaScript and on very short screens. */
export function HowStory({ how, children }: Pick<HomeContent, "how"> & { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [step, setStep] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = track.current;
    if (!element || failed) return;
    let stop: (() => void) | undefined;
    let cancelled = false;

    // Three.js is only downloaded when the section is one screen away.
    const nearby = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        nearby.disconnect();
        try {
          const { startHowScene } = await import("@/lib/scenes/how-scene");
          if (cancelled || !canvas.current) return;
          const dispose = await startHowScene({
            canvas: canvas.current,
            track: element,
            onStep: setStep,
            onLost: () => setFailed(true),
          });
          if (cancelled) dispose();
          else stop = dispose;
        } catch {
          if (!cancelled) setFailed(true);
        }
      },
      { rootMargin: "100% 0px" },
    );
    nearby.observe(element);

    return () => {
      cancelled = true;
      nearby.disconnect();
      stop?.();
    };
  }, [failed]);

  if (failed) return children;

  return (
    <>
      <div className="story:hidden">{children}</div>
      <div ref={track} className="hidden h-[360vh] story:block">
        <div className="sticky top-0 h-svh overflow-hidden">
          <Container className="grid h-full grid-rows-[auto_minmax(0,1fr)_auto] pt-12 pb-24 md:grid-cols-[minmax(0,380px)_minmax(0,1fr)] md:grid-rows-[auto_minmax(0,1fr)] md:gap-x-8 md:py-16">
            <div>
              <Eyebrow>{how.eyebrow}</Eyebrow>
              <SectionTitle className="">{how.title}</SectionTitle>
            </div>
            <canvas
              ref={canvas}
              aria-hidden
              className="size-full min-h-0 md:col-start-2 md:row-span-2 md:row-start-1"
            />
            <ol className="grid md:self-center">
              {how.steps.map((item, index) => (
                <li
                  key={item.title}
                  className={`[grid-area:1/1] transition-opacity duration-300 ${index === step ? "opacity-100" : "opacity-0"}`}
                >
                  <p className="font-display text-[clamp(56px,8vw,104px)] leading-none font-bold tracking-[-0.03em] text-violet">
                    {item.count}
                  </p>
                  <h3 className="mt-3 mb-2 font-display text-[22px] font-bold">{item.title}</h3>
                  <p className="text-[16px] text-muted">{item.text}</p>
                </li>
              ))}
            </ol>
          </Container>
        </div>
      </div>
    </>
  );
}

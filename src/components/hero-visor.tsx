"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Swaps the hero illustration (`children`) for the same visor in 3D once it is ready. The
 * illustration stays for people who prefer less motion and wherever WebGL is missing. */
export function HeroVisor({ children }: { children: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop: (() => void) | undefined;
    let cancelled = false;

    const start = async () => {
      try {
        const { startHeroScene } = await import("@/lib/scenes/hero-scene");
        if (cancelled || !canvas.current) return;
        const dispose = await startHeroScene({
          canvas: canvas.current,
          onLost: () => {
            stop?.();
            stop = undefined;
            setLive(false);
          },
        });
        if (cancelled) return dispose();
        stop = dispose;
        setLive(true);
      } catch {
        // Without WebGL the illustration stays.
      }
    };
    // The page comes first: Three.js waits until everything else has loaded.
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", start);
      stop?.();
    };
  }, []);

  return (
    <div className="relative">
      <div className={`transition-opacity duration-300 ${live ? "opacity-0" : ""}`}>{children}</div>
      <canvas
        ref={canvas}
        aria-hidden
        className={`absolute inset-0 size-full transition-opacity duration-300 ${live ? "" : "opacity-0"}`}
      />
    </div>
  );
}

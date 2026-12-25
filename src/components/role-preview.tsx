"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type Slot = {
  id: string;
  name: string;
  summary: string;
  href: string;
  details: { title: string; text: string }[];
};

/** Buttons with the avatars, and a screen with a summary of the chosen role. */
export function RolePreview({ slots, openLabel }: { slots: Slot[]; openLabel: string }) {
  const [selected, setSelected] = useState(slots[0]);
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-5 max-[960px]:grid-cols-1">
      <ul className="grid grid-cols-4 gap-3 max-sm:gap-2">
        {slots.map((slot) => (
          <li key={slot.id} className="flex">
            <button
              type="button"
              aria-pressed={slot === selected}
              onClick={() => setSelected(slot)}
              className="flex w-full cursor-pointer flex-col items-center rounded-card-sm border-2 border-transparent bg-bg px-2 pt-2 pb-3 text-center text-[13px] leading-[1.25] font-semibold text-ink hover:border-lavender focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan aria-pressed:border-cyan max-sm:px-1 max-sm:pt-1 max-sm:pb-2 max-sm:text-[12px]"
            >
              <Avatar id={slot.id} className="mb-1 w-full max-w-28" />
              <span className="my-auto w-full max-sm:sr-only">{slot.name}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="rounded-lg bg-ink p-2 text-ink">
        {/* The entries share one grid cell, so the screen keeps the height of the longest. */}
        <div aria-live="polite" className="grid h-full rounded-md bg-bg p-7 max-sm:p-5">
          {slots.map((slot) => (
            <div
              key={slot.id}
              className={`col-start-1 row-start-1 flex flex-col ${slot === selected ? "" : "invisible"}`}
            >
              <div className="mb-4 flex items-center gap-5 max-sm:gap-3">
                <Avatar id={slot.id} className="w-32 flex-none max-sm:w-24" />
                <h3 className="font-display text-[clamp(22px,2.6vw,30px)] leading-[1.1] font-bold tracking-[-0.5px]">
                  {slot.name}
                </h3>
              </div>
              <p className="mb-5 text-[18px] leading-[1.5] font-medium max-sm:text-[17px]">
                {slot.summary}
              </p>
              {slot.details.map(({ title, text }) => (
                <div key={title} className="mb-4">
                  <h4 className="mb-1 font-display text-[16px] font-bold text-violet">{title}</h4>
                  <p className="text-[15px] text-text">{text}</p>
                </div>
              ))}
              <Link
                href={slot.href}
                className="mt-auto inline-flex min-h-11 items-center self-start font-semibold text-teal hover:text-violet"
              >
                {openLabel}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Decorative: the role's name is always next to it. */
function Avatar({ id, className }: { id: string; className: string }) {
  return (
    <Image
      src={`/img/talentdex/${id}.webp`}
      alt=""
      width={640}
      height={640}
      className={`aspect-square h-auto ${className}`}
    />
  );
}

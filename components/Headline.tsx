"use client";

import { useSearchParams } from "next/navigation";

export type HeadlineOption = { title: string; sub: string };

export function HeadlineText({ headline }: { headline: HeadlineOption }) {
  return (
    <>
      <h1 className="mx-auto max-w-4xl text-5xl leading-[1.02] font-bold tracking-tighter text-balance sm:text-7xl">
        {headline.title}
      </h1>
      <p className="mx-auto mt-5 max-w-2xl text-lg text-muted text-pretty sm:text-2xl sm:leading-snug">{headline.sub}</p>
    </>
  );
}

/** Draft preview only: /?h=2 shows the second option. Remove once a headline is chosen. */
export function HeadlinePicker({ options }: { options: HeadlineOption[] }) {
  const h = Number(useSearchParams().get("h"));
  return <HeadlineText headline={options[h - 1] ?? options[0]} />;
}

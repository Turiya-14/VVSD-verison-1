"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cx } from "@/components/ui";

type Step = { title: string; guest: string; host: string };

/**
 * The guest's journey told beside a phone that stays in view (large screens) and shows
 * the step being read. On phones, each step carries its own small screen instead.
 * Every screen is server-rendered; this component only follows the scroll.
 */
export function JourneyScroller({ steps, screens, hostLabel }: { steps: Step[]; screens: ReactNode[]; hostLabel: string }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
        }
      },
      // A step counts as "being read" while it crosses the middle band of the window.
      { rootMargin: "-45% 0px -45% 0px" },
    );
    for (const el of refs.current) if (el) io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_340px] lg:gap-20">
      <ol className="space-y-16 lg:space-y-0">
        {steps.map((s, i) => (
          <li
            key={s.title}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-step={i}
            className={cx(
              "transition-opacity duration-500 lg:flex lg:min-h-[62vh] lg:flex-col lg:justify-center",
              i === active ? "lg:opacity-100" : "lg:opacity-35",
            )}
          >
            <p className="text-sm font-semibold text-maroon">
              {i + 1} / {steps.length}
            </p>
            <h3 className="mt-2 font-serif text-3xl sm:text-4xl">{s.title}</h3>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">{s.guest}</p>
            <p className="mt-5 max-w-xl border-l-2 border-gold pl-4 leading-relaxed">
              <span className="block text-xs font-semibold tracking-wider text-maroon uppercase">{hostLabel}</span>
              {s.host}
            </p>
            {/* Phones: the step's own screen, inline */}
            <div className="mt-8 lg:hidden">
              <div className="mx-auto h-[440px] w-[min(80vw,280px)] overflow-hidden rounded-[2rem] border-[7px] border-ink bg-ink shadow-xl shadow-maroon/20">
                <div className="h-full overflow-hidden rounded-[1.5rem]">{screens[i]}</div>
              </div>
            </div>
          </li>
        ))}
      </ol>

      {/* Large screens: one phone that follows the reader */}
      <div className="hidden lg:block">
        <div className="sticky top-[calc(50vh-300px)]">
          <div className="relative h-[600px] w-[300px] rounded-[2.6rem] border-[10px] border-ink bg-ink shadow-2xl shadow-maroon/30">
            <div className="absolute top-2 left-1/2 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-ink" />
            <div className="relative h-full overflow-hidden rounded-[1.9rem]">
              {screens.map((screen, i) => (
                <div
                  key={i}
                  aria-hidden={i !== active}
                  className={cx(
                    "absolute inset-0 transition-[opacity,translate] duration-500 motion-reduce:transition-none",
                    i === active ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
                  )}
                >
                  {screen}
                </div>
              ))}
            </div>
          </div>
          <div aria-hidden className="mt-5 flex justify-center gap-2">
            {steps.map((s, i) => (
              <span key={s.title} className={cx("h-1.5 rounded-full transition-all duration-500", i === active ? "w-6 bg-maroon" : "w-1.5 bg-maroon/25")} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

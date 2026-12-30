"use client";

import { useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  PRESS_CATEGORIES,
  PRESS_ROOM_CLIPS,
  type PressCategory,
} from "@/data/portfolio";
import { Reveal } from "./Reveal";

type FilterValue = "All" | PressCategory;

export function PressRoom() {
  const [activeCategory, setActiveCategory] = useState<FilterValue>("All");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const filteredClips =
    activeCategory === "All"
      ? PRESS_ROOM_CLIPS
      : PRESS_ROOM_CLIPS.filter((clip) => clip.category === activeCategory);

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const count = PRESS_CATEGORIES.length;
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % count;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextCategory = PRESS_CATEGORIES[nextIndex];
      setActiveCategory(nextCategory);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const hasOddRemainder = filteredClips.length % 2 === 1;

  return (
    <section
      id="press-room"
      className="scroll-mt-16 bg-paper py-24 lg:py-36"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-secondary">
                01 / THE PRESS ROOM
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2.1rem,3.6vw,3.35rem)] font-normal leading-[1.06] tracking-[-0.015em] text-ink">
                Selected Earned Media
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary lg:whitespace-nowrap lg:text-right">
              {filteredClips.length} ARCHIVED{" "}
              {filteredClips.length === 1 ? "CLIP" : "CLIPS"} · PLACEHOLDER URLS
              READY TO SWAP
            </p>
          </div>
        </Reveal>

        {/* Sharp text-only filter tabs with 1px active underline */}
        <div
          role="tablist"
          aria-label="Filter earned media by beat"
          className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-b border-hairline sm:gap-x-9"
        >
          {PRESS_CATEGORIES.map((category, index) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`press-tab-${index}`}
                aria-selected={isActive}
                aria-controls="press-room-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveCategory(category)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={[
                  "relative -mb-px cursor-pointer pb-3.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ink",
                  isActive
                    ? "border-b border-ink text-ink font-medium"
                    : "border-b border-transparent text-ink-secondary hover:text-ink",
                ].join(" ")}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 1px Hairline Architectural Grid */}
        <div
          id="press-room-panel"
          role="tabpanel"
          aria-labelledby={`press-tab-${PRESS_CATEGORIES.indexOf(activeCategory)}`}
          className="mt-10"
        >
          <AnimatePresence mode="wait">
            <m.div
              key={activeCategory}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-2"
            >
              {filteredClips.map((clip) => (
                <article
                  key={clip.id}
                  className="group flex flex-col justify-between bg-paper p-7 transition-colors duration-200 hover:bg-surface sm:p-8"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-serif text-xl font-semibold leading-tight text-ink sm:text-[22px]">
                        {clip.outlet}
                      </h3>
                      <span className="shrink-0 pt-1 text-right font-mono text-[10px] uppercase tracking-[0.15em] text-ink-secondary">
                        {clip.category}
                      </span>
                    </div>

                    <a
                      href={clip.url}
                      target={clip.isPlaceholder ? undefined : "_blank"}
                      rel={clip.isPlaceholder ? undefined : "noopener noreferrer"}
                      onClick={(event) => {
                        if (clip.isPlaceholder) {
                          event.preventDefault();
                        }
                      }}
                      title={
                        clip.isPlaceholder
                          ? "Placeholder clip URL — replace in data/portfolio.ts"
                          : `Read article on ${clip.outlet}`
                      }
                      className="mt-6 flex items-start justify-between gap-4 text-left focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ink"
                    >
                      <span className="text-[17px] font-medium leading-snug tracking-[-0.005em] text-ink sm:text-lg">
                        {clip.headline}
                      </span>
                      <ArrowUpRight
                        className="mt-1 h-4 w-4 shrink-0 text-ink-secondary transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                        strokeWidth={1.25}
                        aria-hidden="true"
                      />
                    </a>
                  </div>

                  <div className="mt-8 border-t border-hairline pt-5">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-secondary">
                        THE ANGLE
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-secondary">
                        {clip.client} · {clip.year}
                      </span>
                    </div>
                    <p className="mt-3 whitespace-pre-line text-[13.5px] leading-[1.65] text-ink-secondary">
                      {clip.narrativeAngle}
                    </p>
                  </div>
                </article>
              ))}

              {hasOddRemainder ? (
                <div
                  aria-hidden="true"
                  className="hidden bg-paper md:block"
                />
              ) : null}
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { Suspense, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import type { PitchRoomConfig, PitchStrategicPlay } from "@/data/pitches/types";
import { DossierButton } from "@/components/dossier/DossierButton";
import { trackEvent } from "@/lib/track";
import { usePitchTelemetry } from "@/lib/usePitchTelemetry";

function HangtagBannerInner() {
  const searchParams = useSearchParams();
  const isHangtag = searchParams.get("src") === "hangtag";

  if (!isHangtag) return null;

  return (
    <div
      role="status"
      className="border-b border-hairline bg-surface/80"
    >
      <div className="mx-auto flex max-w-[1320px] items-center justify-center px-5 py-2.5 text-center sm:px-8 lg:px-12">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-gully sm:text-[11px]">
          THANK YOU FOR SCANNING THE HANGTAG — THIS BRIEFING WAS BUILT FOR YOUR
          SECTOR 4 DESK.
        </p>
      </div>
    </div>
  );
}

function HangtagBanner() {
  return (
    <Suspense fallback={null}>
      <HangtagBannerInner />
    </Suspense>
  );
}

function PlayDetailContent({ play }: { play: PitchStrategicPlay }) {
  return (
    <div className="space-y-10">
      {/* Header + Opportunity */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-gully sm:text-[11px]">
            {play.number.toUpperCase()} · {play.horizon.toUpperCase()}
          </p>
          <h3 className="mt-3 font-serif text-[clamp(1.75rem,2.8vw,2.45rem)] font-normal leading-[1.1] tracking-[-0.015em] text-ink">
            {play.title}
          </h3>
          <div className="mt-6 border-t border-hairline pt-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-secondary">
              PRIMARY OUTCOME
            </p>
            <p className="mt-2 font-serif text-[19px] italic leading-[1.4] text-ink">
              {play.primaryOutcome}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 lg:border-l lg:border-hairline lg:pl-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-secondary">
            THE OPPORTUNITY
          </p>
          <p className="mt-3 text-[15px] leading-[1.75] text-ink">
            {play.thesis}
          </p>

          <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-secondary">
            KEY TACTICS
          </p>
          <ul className="mt-4 space-y-3.5">
            {play.tactics.map((tactic) => (
              <li
                key={tactic}
                className="flex items-start gap-3 text-[14.5px] leading-[1.68] text-ink-secondary"
              >
                <span
                  aria-hidden="true"
                  className="mt-[10px] h-px w-3.5 shrink-0 bg-accent-gully"
                />
                <span>{tactic}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Dedicated 3-Wave Timeline (Play 02) */}
      {play.timelineWaves && play.timelineWaves.length > 0 ? (
        <div className="border-t border-hairline pt-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-gully sm:text-[11px]">
            3-WAVE LAUNCH ARCHITECTURE
          </p>
          <div className="mt-6 grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-3">
            {play.timelineWaves.map((wave, idx) => (
              <div key={wave.phase} className="bg-paper p-6 sm:p-7">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 bg-accent-gully"
                  />
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent-gully">
                    {wave.phase}
                  </span>
                </div>
                <p className="mt-3 font-serif text-xl font-medium leading-tight text-ink">
                  {idx + 1}. {wave.label}
                </p>
                <p className="mt-3 text-[13.5px] leading-[1.65] text-ink-secondary">
                  {wave.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {/* Dedicated Dual-Founder Matrix (Play 03) */}
      {play.founderMatrix && play.founderMatrix.length > 0 ? (
        <div className="border-t border-hairline pt-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-gully sm:text-[11px]">
            DUAL-FOUNDER NARRATIVE MATRIX
          </p>
          <div className="mt-6 grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-2">
            {play.founderMatrix.map((founder) => (
              <div key={founder.name} className="bg-paper p-6 sm:p-8">
                <h4 className="font-serif text-[26px] font-normal leading-tight text-ink">
                  {founder.name}
                </h4>
                <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-accent-gully sm:text-[11px]">
                  {founder.lane}
                </p>

                <div className="mt-6 space-y-5 border-t border-hairline pt-5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-secondary">
                      CORE THEMES
                    </p>
                    <p className="mt-2 text-[14px] leading-[1.65] text-ink">
                      {founder.themes}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-secondary">
                      PRIORITY CHANNELS
                    </p>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-ink-secondary">
                      {founder.channels}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {/* Target Outlets */}
      <div className="flex flex-col gap-3 border-t border-hairline pt-6 sm:flex-row sm:items-baseline sm:justify-between">
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-secondary">
          TARGET OUTLETS
        </span>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink sm:text-right">
          {play.targetOutlets.join(" · ")}
        </p>
      </div>
    </div>
  );
}

interface GullyLabsPitchProps {
  config: PitchRoomConfig;
}

export function GullyLabsPitch({ config }: GullyLabsPitchProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activePlay = config.strategicPlays[activeIndex];
  const route = `/${config.slug}`;

  usePitchTelemetry({ route });

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const count = config.strategicPlays.length;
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
      setActiveIndex(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      {/* Minimal Sticky Top Bar */}
      <header className="sticky top-0 z-40 h-16 border-b border-hairline bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.16em] text-ink transition-colors hover:text-accent-gully sm:text-[11px]"
          >
            <span aria-hidden="true">←</span>
            <span>View Full Portfolio</span>
          </Link>

          <div className="hidden items-center gap-2.5 md:flex">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 bg-accent-gully"
            />
            <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.18em] text-ink-secondary">
              PRIVATE BRIEFING · {config.brandName.toUpperCase()}
            </span>
          </div>

          <DossierButton
            route={route}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-none bg-ink px-3 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-paper transition-colors hover:bg-[#2A2927] sm:px-4 sm:py-2.5 sm:text-[11px]"
          >
            <Download
              className="h-3.5 w-3.5"
              strokeWidth={1.25}
              aria-hidden="true"
            />
            <span className="hidden sm:inline">Download Resume (PDF)</span>
            <span className="sm:hidden">Resume (PDF)</span>
          </DossierButton>
        </div>
      </header>

      {/* UTM Personalization Banner (?src=hangtag) */}
      <HangtagBanner />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-hairline bg-paper">
          <div className="mx-auto max-w-[1320px] px-5 pb-16 pt-16 sm:px-8 sm:pt-20 lg:px-12 lg:pb-24 lg:pt-28">
            <p className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-accent-gully sm:text-[11px]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 bg-accent-gully"
              />
              <span>{config.hero.eyebrow}</span>
            </p>

            <h1 className="mt-6 max-w-5xl font-serif text-[clamp(2.55rem,5vw,4.65rem)] font-normal leading-[1.03] tracking-[-0.02em] text-ink">
              {config.hero.headline}
            </h1>

            <p className="mt-8 max-w-2xl text-[16px] leading-[1.72] text-ink-secondary sm:text-[17px]">
              {config.hero.subheadline}
            </p>

            {config.hero.meta && config.hero.meta.length > 0 ? (
              <div className="mt-14 grid grid-cols-2 border-t border-hairline pt-6 sm:grid-cols-4 sm:gap-6">
                {config.hero.meta.map((item) => (
                  <div key={item.label} className="py-2 sm:py-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
                      {item.label}
                    </p>
                    <p className="mt-1.5 text-[13.5px] font-medium text-ink">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </section>

        {/* Market Diagnosis */}
        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-secondary">
                  01 / MARKET DIAGNOSIS
                </p>
                <h2 className="mt-4 font-serif text-[clamp(2rem,3.4vw,3.15rem)] font-normal leading-[1.08] tracking-[-0.015em] text-ink">
                  Three Signals Driving This Blueprint
                </h2>
              </div>
              <p className="max-w-sm text-[13.5px] leading-[1.6] text-ink-secondary">
                Observed from public filings, retail launches, and category
                benchmarks as of December 2026.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-3">
              {config.diagnosisCards.map((card) => (
                <article
                  key={card.id}
                  className="flex flex-col justify-between bg-paper p-7 sm:p-9"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-gully sm:text-[11px]">
                      {card.label}
                    </p>
                    <h3 className="mt-5 font-serif text-[clamp(1.65rem,2.4vw,2.15rem)] font-normal leading-[1.12] tracking-[-0.01em] text-ink">
                      {card.title}
                    </h3>
                    <p className="mt-4 text-[14.5px] leading-[1.7] text-ink-secondary">
                      {card.observation}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-hairline pt-4">
                    <p className="text-[13px] italic leading-[1.6] text-ink">
                      {card.implication}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive 90-Day Blueprint */}
        <section className="border-t border-hairline bg-paper py-20 lg:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-secondary">
                02 / 90-DAY EARNED MEDIA BLUEPRINT
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2rem,3.4vw,3.15rem)] font-normal leading-[1.08] tracking-[-0.015em] text-ink">
                Three Strategic Plays
              </h2>
            </div>

            {/* Desktop Tabbed Blueprint */}
            <div className="mt-12 hidden md:block">
              <div
                role="tablist"
                aria-label="90-day strategic plays"
                className="grid grid-cols-3 border-b border-hairline"
              >
                {config.strategicPlays.map((play, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={play.id}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`play-tab-${play.id}`}
                      aria-selected={isActive}
                      aria-controls={`play-panel-${play.id}`}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setActiveIndex(idx)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={[
                        "relative -mb-px cursor-pointer pb-4 pt-2 text-left font-mono text-[11px] uppercase tracking-[0.16em] transition-colors focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ink",
                        isActive
                          ? "border-b-2 border-accent-gully font-medium text-ink"
                          : "border-b border-transparent text-ink-secondary hover:text-ink",
                      ].join(" ")}
                    >
                      {play.tabLabel ?? `${play.number} / ${play.title}`}
                    </button>
                  );
                })}
              </div>

              <div
                id={`play-panel-${activePlay.id}`}
                role="tabpanel"
                aria-labelledby={`play-tab-${activePlay.id}`}
                className="border border-t-0 border-hairline bg-surface/40 p-10 lg:p-12"
              >
                <AnimatePresence mode="wait">
                  <m.div
                    key={activePlay.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <PlayDetailContent play={activePlay} />
                  </m.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Mobile Stacked Cards (so thumb-scrolling never hides Plays 02 & 03) */}
            <div className="mt-10 space-y-6 md:hidden">
              {config.strategicPlays.map((play) => (
                <article
                  key={play.id}
                  className="border border-hairline bg-surface/35 p-6"
                >
                  <PlayDetailContent play={play} />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Proof Mapping */}
        <section className="border-t border-hairline bg-paper py-20 lg:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-secondary">
                03 / PROOF MAPPING
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2rem,3.4vw,3.15rem)] font-normal leading-[1.08] tracking-[-0.015em] text-ink">
                Why This Track Record Fits Gully Labs
              </h2>
            </div>

            <div className="mt-12 border-t border-hairline">
              {config.proofMapping.map((row, idx) => (
                <div
                  key={row.id}
                  className="grid grid-cols-1 gap-4 border-b border-hairline py-8 md:grid-cols-12 md:items-baseline md:gap-8 lg:py-10"
                >
                  <div className="md:col-span-1">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-gully">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="md:col-span-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
                      GULLY LABS NEED
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-normal leading-tight text-ink">
                      {row.challengeAnalog}
                    </h3>
                  </div>
                  <div className="md:col-span-7">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
                      VERIFIED PROOF
                    </p>
                    <p className="mt-2 text-[15px] leading-[1.68] text-ink">
                      {row.verifiedResult}
                    </p>
                    <p className="mt-2 text-[13.5px] leading-[1.6] text-ink-secondary">
                      {row.transferableLesson}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Conversion Footer */}
      <footer className="border-t border-hairline bg-surface">
        <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-gully">
            {config.cta.eyebrow}
          </p>
          <h2 className="mt-5 max-w-4xl font-serif text-[clamp(2.1rem,4vw,3.6rem)] font-normal leading-[1.06] tracking-[-0.015em] text-ink">
            {config.cta.heading}
          </h2>
          <p className="mt-6 max-w-2xl text-[15px] leading-[1.7] text-ink-secondary">
            {config.cta.body}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={config.cta.primaryHref}
              onClick={() =>
                trackEvent({
                  event: "high_intent_action",
                  route,
                  meta: { action: "send_email" },
                })
              }
              className="group inline-flex items-center gap-2.5 rounded-none bg-accent-gully px-6 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-paper transition-colors hover:bg-[#8E3226]"
            >
              <span>{config.cta.primaryLabel}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.25}
                aria-hidden="true"
              />
            </a>

            {config.cta.secondaryHref && config.cta.secondaryLabel ? (
              <a
                href={config.cta.secondaryHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent({
                    event: "high_intent_action",
                    route,
                    meta: { action: "whatsapp" },
                  })
                }
                className="group inline-flex items-center gap-2.5 rounded-none border border-ink bg-transparent px-6 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                <span>{config.cta.secondaryLabel}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
              </a>
            ) : null}

            {config.cta.tertiaryHref && config.cta.tertiaryLabel ? (
              <DossierButton
                route={route}
                className="group inline-flex items-center gap-2.5 rounded-none border border-hairline bg-paper px-6 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:border-ink"
              >
                <Download
                  className="h-4 w-4"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
                <span>{config.cta.tertiaryLabel}</span>
              </DossierButton>
            ) : null}
          </div>

          <div className="mt-16 flex flex-col gap-4 border-t border-hairline pt-6 lg:flex-row lg:items-center lg:justify-between">
            <p className="font-mono text-[11px] leading-[1.6] text-ink-secondary">
              {config.cta.legalNote}
            </p>
            <p className="shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary">
              {config.issueNumber} · {config.cta.signoffName?.toUpperCase()}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

"use client";

import Link from "next/link";
import { Suspense, useCallback, useEffect, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import type { PitchRoomConfig } from "@/data/pitches/types";
import { DossierButton } from "@/components/dossier/DossierButton";
import { trackEvent } from "@/lib/track";
import { usePitchTelemetry } from "@/lib/usePitchTelemetry";
import { DripInviteGate, type UnlockMethod } from "./DripInviteGate";

const STORAGE_UNLOCKED_KEY = "drip_memo_unlocked";
const STORAGE_METHOD_KEY = "drip_unlock_method";
const UNLOCK_EVENT = "drip-memo-unlock-change";

function subscribeUnlockState(callback: () => void) {
  window.addEventListener(UNLOCK_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(UNLOCK_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getUnlockSnapshot() {
  try {
    return window.sessionStorage.getItem(STORAGE_UNLOCKED_KEY) === "true";
  } catch {
    return false;
  }
}

function getUnlockServerSnapshot() {
  return false;
}

interface QueryAutoUnlockProps {
  acceptedCodes: string[];
  onAutoUnlock: (method: UnlockMethod) => void;
}

function QueryAutoUnlock({
  acceptedCodes,
  onAutoUnlock,
}: QueryAutoUnlockProps) {
  const searchParams = useSearchParams();
  const codeParam = searchParams.get("code");

  useEffect(() => {
    if (!codeParam) return;
    const normalized = codeParam.trim().toUpperCase();
    if (acceptedCodes.includes(normalized)) {
      onAutoUnlock("query_param");
    }
  }, [codeParam, acceptedCodes, onAutoUnlock]);

  return null;
}

interface DripClubPitchProps {
  config: PitchRoomConfig;
}

export function DripClubPitch({ config }: DripClubPitchProps) {
  const route = `/${config.slug}`;
  const isUnlocked = useSyncExternalStore(
    subscribeUnlockState,
    getUnlockSnapshot,
    getUnlockServerSnapshot
  );

  usePitchTelemetry({ route, active: isUnlocked });

  const acceptedCodes = (config.inviteGate?.acceptedCodes ?? []).map((code) =>
    code.trim().toUpperCase()
  );

  const handleUnlock = useCallback(
    (method: UnlockMethod) => {
      try {
        window.sessionStorage.setItem(STORAGE_UNLOCKED_KEY, "true");
        window.sessionStorage.setItem(STORAGE_METHOD_KEY, method);
      } catch {
        // Ignore storage access errors in restricted private browsing modes
      }
      trackEvent({
        event: "drip_gate_unlocked",
        route,
        meta: { method },
      });
      window.dispatchEvent(new Event(UNLOCK_EVENT));
    },
    [route]
  );

  // Lock body scroll while the obsidian curtain gate is active
  useEffect(() => {
    if (!config.inviteGate?.enabled || isUnlocked) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [config.inviteGate?.enabled, isUnlocked]);

  return (
    <div className="flex min-h-screen flex-col bg-obsidian text-chalk">
      {/* Query param ?code=AUDACITY auto-unlock inside Suspense */}
      <Suspense fallback={null}>
        <QueryAutoUnlock
          acceptedCodes={acceptedCodes}
          onAutoUnlock={handleUnlock}
        />
      </Suspense>

      {/* Signature Reverse-Invite Gate with 600ms vertical curtain exit */}
      <AnimatePresence>
        {config.inviteGate?.enabled && !isUnlocked ? (
          <DripInviteGate gate={config.inviteGate} onUnlock={handleUnlock} />
        ) : null}
      </AnimatePresence>

      {/* Sticky Obsidian Top Bar */}
      <header className="sticky top-0 z-40 h-16 border-b border-obsidian-border bg-obsidian/92 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.16em] text-chalk-muted transition-colors hover:text-chalk sm:text-[11px]"
          >
            <span aria-hidden="true">←</span>
            <span>Full Portfolio</span>
          </Link>

          <div className="hidden items-center gap-2.5 md:flex">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 bg-accent-drip"
            />
            <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.2em] text-chalk-muted">
              PRIVATE MEMO · {config.brandName.toUpperCase()}
            </span>
          </div>

          <DossierButton
            route={route}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-none border border-obsidian-border bg-obsidian-surface px-3 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-chalk transition-colors hover:border-accent-drip hover:text-accent-drip sm:px-4 sm:py-2.5 sm:text-[11px]"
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

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-obsidian-border bg-obsidian">
          <div className="mx-auto max-w-[1320px] px-5 pb-16 pt-16 sm:px-8 sm:pt-20 lg:px-12 lg:pb-24 lg:pt-28">
            <p className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-accent-drip sm:text-[11px]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 bg-accent-drip"
              />
              <span>{config.hero.eyebrow}</span>
            </p>

            <h1 className="mt-6 max-w-5xl font-serif text-[clamp(2.55rem,5vw,4.65rem)] font-normal leading-[1.03] tracking-[-0.02em] text-chalk">
              {config.hero.headline}
            </h1>

            <p className="mt-8 max-w-2xl text-[16px] leading-[1.72] text-chalk-muted sm:text-[17px]">
              {config.hero.subheadline}
            </p>

            {config.hero.meta && config.hero.meta.length > 0 ? (
              <div className="mt-14 grid grid-cols-2 border-t border-obsidian-border pt-6 sm:grid-cols-4 sm:gap-6">
                {config.hero.meta.map((item) => (
                  <div key={item.label} className="py-2 sm:py-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-chalk-muted">
                      {item.label}
                    </p>
                    <p className="mt-1.5 text-[13.5px] font-medium text-chalk">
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
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-chalk-muted">
              01 / SITUATION DIAGNOSIS
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2rem,3.4vw,3.15rem)] font-normal leading-[1.08] tracking-[-0.015em] text-chalk">
              The Narrative Inflection Point
            </h2>

            <div className="mt-12 grid grid-cols-1 gap-px border border-obsidian-border bg-obsidian-border md:grid-cols-3">
              {config.diagnosisCards.map((card) => (
                <article
                  key={card.id}
                  className="flex flex-col justify-between bg-obsidian-surface p-7 sm:p-9"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-drip sm:text-[11px]">
                      {card.label}
                    </p>
                    <h3 className="mt-5 font-serif text-[clamp(1.65rem,2.4vw,2.15rem)] font-normal leading-[1.12] tracking-[-0.01em] text-chalk">
                      {card.title}
                    </h3>
                    <p className="mt-4 text-[14.5px] leading-[1.7] text-chalk-muted">
                      {card.observation}
                    </p>
                  </div>
                  <div className="mt-8 border-t border-obsidian-border pt-4">
                    <p className="text-[13px] italic leading-[1.6] text-chalk">
                      {card.implication}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Three Strategic Pillars */}
        <section className="border-t border-obsidian-border bg-obsidian py-20 lg:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-chalk-muted">
              02 / COMMUNICATIONS ARCHITECTURE
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2rem,3.4vw,3.15rem)] font-normal leading-[1.08] tracking-[-0.015em] text-chalk">
              Three Strategic Pillars
            </h2>

            <div className="mt-12 space-y-6">
              {config.strategicPlays.map((pillar) => (
                <article
                  key={pillar.id}
                  className="border border-obsidian-border bg-obsidian-surface p-7 sm:p-10 lg:p-12"
                >
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-drip sm:text-[11px]">
                        {pillar.number.toUpperCase()} ·{" "}
                        {pillar.horizon.toUpperCase()}
                      </p>
                      <h3 className="mt-3 font-serif text-[clamp(1.7rem,2.7vw,2.35rem)] font-normal leading-[1.12] tracking-[-0.01em] text-chalk">
                        {pillar.title}
                      </h3>
                      <div className="mt-6 border-t border-obsidian-border pt-4">
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-chalk-muted">
                          STRATEGIC OUTCOME
                        </p>
                        <p className="mt-2 font-serif text-[19px] italic leading-[1.4] text-chalk">
                          {pillar.primaryOutcome}
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-7 lg:border-l lg:border-obsidian-border lg:pl-10">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-chalk-muted">
                        THE OPPORTUNITY
                      </p>
                      <p className="mt-3 text-[15px] leading-[1.75] text-chalk">
                        {pillar.thesis}
                      </p>

                      <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-chalk-muted">
                        EXECUTION TRACKS
                      </p>
                      <ul className="mt-4 space-y-3.5">
                        {pillar.tactics.map((tactic) => (
                          <li
                            key={tactic}
                            className="flex items-start gap-3 text-[14.5px] leading-[1.68] text-chalk-muted"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[10px] h-px w-3.5 shrink-0 bg-accent-drip"
                            />
                            <span>{tactic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col gap-3 border-t border-obsidian-border pt-6 sm:flex-row sm:items-baseline sm:justify-between">
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-chalk-muted">
                      TARGET OUTLETS
                    </span>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-drip sm:text-right">
                      {pillar.targetOutlets.join(" · ")}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Six Months From Now — Editorial Clippings */}
        {config.mockHeadlines && config.mockHeadlines.length > 0 ? (
          <section className="border-t border-obsidian-border bg-obsidian py-20 lg:py-28">
            <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-chalk-muted">
                03 / SIX MONTHS FROM NOW
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2rem,3.4vw,3.15rem)] font-normal leading-[1.08] tracking-[-0.015em] text-chalk">
                Projected Editorial Clippings
              </h2>

              <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                {config.mockHeadlines.map((clip, idx) => (
                  <article
                    key={clip.id}
                    className="flex flex-col justify-between border border-obsidian-border bg-obsidian-surface p-7 sm:p-8"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 border-b-2 border-chalk/25 pb-3">
                        <span className="font-serif text-[17px] font-semibold tracking-[0.06em] text-chalk">
                          {clip.outlet}
                        </span>
                        <span className="shrink-0 font-mono text-[9.5px] uppercase tracking-[0.16em] text-accent-drip">
                          {clip.category}
                        </span>
                      </div>

                      <p className="mt-7 font-serif text-[clamp(1.4rem,2.1vw,1.8rem)] font-normal leading-[1.2] tracking-[-0.01em] text-chalk">
                        “{clip.headline}”
                      </p>
                    </div>

                    <div className="mt-10 flex items-center justify-between border-t border-obsidian-border pt-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-chalk-muted">
                        CLIPPING 0{idx + 1}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-chalk-muted">
                        TARGET ANGLE
                      </span>
                    </div>
                  </article>
                ))}
              </div>

              {config.mockHeadlinesDisclaimer ? (
                <p className="mt-6 font-mono text-[11px] tracking-[0.05em] text-chalk-muted">
                  {config.mockHeadlinesDisclaimer}
                </p>
              ) : null}
            </div>
          </section>
        ) : null}

        {/* Proof Mapping */}
        <section className="border-t border-obsidian-border bg-obsidian py-20 lg:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-chalk-muted">
              04 / PROOF MAPPING
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2rem,3.4vw,3.15rem)] font-normal leading-[1.08] tracking-[-0.015em] text-chalk">
              Why This Track Record Fits DRIP Club
            </h2>

            <div className="mt-12 border-t border-obsidian-border">
              {config.proofMapping.map((row, idx) => (
                <div
                  key={row.id}
                  className="grid grid-cols-1 gap-4 border-b border-obsidian-border py-8 md:grid-cols-12 md:items-baseline md:gap-8 lg:py-10"
                >
                  <div className="md:col-span-1">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-drip">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="md:col-span-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-chalk-muted">
                      DRIP CLUB NEED
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-normal leading-tight text-chalk">
                      {row.challengeAnalog}
                    </h3>
                  </div>
                  <div className="md:col-span-7">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-chalk-muted">
                      VERIFIED PROOF
                    </p>
                    <p className="mt-2 text-[15px] leading-[1.68] text-chalk">
                      {row.verifiedResult}
                    </p>
                    <p className="mt-2 text-[13.5px] leading-[1.6] text-chalk-muted">
                      {row.transferableLesson}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Obsidian Conversion Footer */}
      <footer className="border-t border-obsidian-border bg-obsidian-surface">
        <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-drip">
            {config.cta.eyebrow}
          </p>
          <h2 className="mt-5 max-w-4xl font-serif text-[clamp(2.1rem,4vw,3.6rem)] font-normal leading-[1.06] tracking-[-0.015em] text-chalk">
            {config.cta.heading}
          </h2>
          <p className="mt-6 max-w-2xl text-[15px] leading-[1.7] text-chalk-muted">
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
              className="group inline-flex items-center gap-2.5 rounded-none bg-accent-drip px-6 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-obsidian transition-colors hover:bg-[#D5C296]"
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
                className="group inline-flex items-center gap-2.5 rounded-none border border-chalk/40 bg-transparent px-6 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-chalk transition-colors hover:border-chalk hover:bg-chalk hover:text-obsidian"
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
                className="group inline-flex items-center gap-2.5 rounded-none border border-obsidian-border bg-obsidian px-6 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-chalk transition-colors hover:border-accent-drip hover:text-accent-drip"
              >
                <Download
                  className="h-4 w-4"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
                <span>{config.cta.tertiaryLabel}</span>
              </DossierButton>
            ) : null}

            <Link
              href="/"
              className="group inline-flex items-center gap-2 px-2 py-4 font-mono text-[11px] uppercase tracking-[0.16em] text-chalk-muted transition-colors hover:text-chalk"
            >
              <span>Explore Full Portfolio</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-16 flex flex-col gap-4 border-t border-obsidian-border pt-6 lg:flex-row lg:items-center lg:justify-between">
            <p className="font-mono text-[11px] leading-[1.6] text-chalk-muted">
              {config.cta.legalNote}
            </p>
            <p className="shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-chalk-muted">
              {config.issueNumber} · {config.cta.signoffName?.toUpperCase()}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

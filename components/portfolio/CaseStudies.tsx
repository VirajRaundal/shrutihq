"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { CASE_STUDIES } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function CaseStudies() {
  const [openIds, setOpenIds] = useState<string[]>([CASE_STUDIES[0].id]);

  const toggleStudy = (id: string) => {
    setOpenIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  return (
    <section
      id="case-studies"
      className="scroll-mt-16 border-t border-hairline bg-paper py-24 lg:py-36"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-secondary">
            02 / MANDATE ARCHIVE
          </p>
          <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.35rem)] font-normal leading-[1.06] tracking-[-0.015em] text-ink">
              Reframed Case Studies
            </h2>
            <p className="max-w-md text-[14px] leading-[1.65] text-ink-secondary">
              Select any mandate row to inspect the brief, earned outcomes, and
              how the communications muscle transfers to luxury and culture
              houses.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 border-t border-hairline">
          {CASE_STUDIES.map((study, idx) => {
            const isOpen = openIds.includes(study.id);
            const panelId = `case-study-panel-${study.id}`;
            const triggerId = `case-study-trigger-${study.id}`;

            return (
              <Reveal key={study.id} delay={idx * 0.04}>
                <div className="border-b border-hairline">
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleStudy(study.id)}
                    className="group grid w-full cursor-pointer grid-cols-1 gap-5 py-8 text-left transition-colors hover:bg-surface/60 focus-visible:outline-1 focus-visible:outline-offset-[-2px] focus-visible:outline-ink sm:px-4 md:grid-cols-12 md:items-center md:gap-6 lg:py-10"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-secondary md:col-span-1">
                      {study.index}
                    </span>

                    <div className="md:col-span-5">
                      <h3 className="font-serif text-[clamp(1.65rem,2.4vw,2.2rem)] font-normal leading-[1.1] tracking-[-0.01em] text-ink">
                        {study.title}
                      </h3>
                      <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-secondary sm:text-[11px]">
                        {study.clients.join(" · ")}
                      </p>
                    </div>

                    <div className="md:col-span-4">
                      <p className="font-serif text-2xl font-normal leading-none text-ink sm:text-[28px]">
                        {study.headlineStat.value}
                      </p>
                      <p className="mt-2 text-[12.5px] leading-snug text-ink-secondary">
                        {study.headlineStat.label}
                      </p>
                    </div>

                    <div className="md:col-span-2 md:text-right">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink">
                        <span>
                          {isOpen ? "Collapse Dossier −" : "Expand Dossier +"}
                        </span>
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <m.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.36,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-1 gap-10 border-t border-hairline bg-surface/55 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:py-12">
                          {/* Column 1: The Mandate */}
                          <div className="lg:col-span-4">
                            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-secondary">
                              THE MANDATE
                            </p>
                            <p className="mt-4 text-[14.5px] leading-[1.72] text-ink">
                              {study.summary}
                            </p>
                            <div className="mt-6 border-t border-hairline pt-4">
                              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
                                {study.sector} · {study.timeframe}
                              </p>
                            </div>
                          </div>

                          {/* Column 2: The Execution & Outcome */}
                          <div className="lg:col-span-4 lg:border-l lg:border-hairline lg:pl-8">
                            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-secondary">
                              THE EXECUTION &amp; OUTCOME
                            </p>
                            <ul className="mt-4 space-y-3">
                              {study.outcomes.map((outcome) => (
                                <li
                                  key={outcome}
                                  className="flex items-start gap-3 text-[14px] leading-[1.65] text-ink"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-[9px] h-px w-3 shrink-0 bg-ink-secondary"
                                  />
                                  <span>{outcome}</span>
                                </li>
                              ))}
                            </ul>
                            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
                              CORE STORY TRACKS
                            </p>
                            <p className="mt-2 text-[13px] leading-[1.65] text-ink-secondary">
                              {study.storyAngles.join(" · ")}
                            </p>
                          </div>

                          {/* Column 3: Luxury & Culture Transferability */}
                          <div className="lg:col-span-4 lg:border-l lg:border-hairline lg:pl-8">
                            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-gully">
                              LUXURY &amp; CULTURE TRANSFERABILITY
                            </p>
                            <p className="mt-4 font-serif text-[20px] font-normal italic leading-[1.45] text-ink">
                              “{study.transferability}”
                            </p>
                            <ul className="mt-6 space-y-2 border-t border-hairline pt-4">
                              {study.strategyPillars.slice(0, 2).map((pillar) => (
                                <li
                                  key={pillar}
                                  className="text-[12.5px] leading-[1.6] text-ink-secondary"
                                >
                                  {pillar}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </m.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

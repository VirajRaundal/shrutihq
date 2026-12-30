"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { X } from "lucide-react";
import { CULTURAL_NOTES, type CulturalNote } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function CulturalNotes() {
  const [activeNote, setActiveNote] = useState<CulturalNote | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!activeNote) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveNote(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [activeNote]);

  return (
    <section
      id="cultural-notes"
      className="scroll-mt-16 border-t border-hairline bg-paper py-24 lg:py-36"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-secondary">
            03 / POINT OF VIEW
          </p>
          <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.35rem)] font-normal leading-[1.06] tracking-[-0.015em] text-ink">
              Cultural Notes
            </h2>
            <p className="max-w-md text-[14px] leading-[1.65] text-ink-secondary">
              Short editorial dispatches on craft vocabulary, earned scarcity,
              and how modern brands command serious press attention.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-2">
          {CULTURAL_NOTES.map((note, idx) => (
            <Reveal key={note.id} delay={idx * 0.06} className="bg-paper">
              <article className="flex h-full flex-col justify-between p-8 transition-colors duration-200 hover:bg-surface sm:p-10 lg:p-12">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-secondary">
                      {note.publishedLabel.toUpperCase()}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-secondary">
                      {note.readingTime.toUpperCase()}
                    </span>
                  </div>

                  <h3 className="mt-6 font-serif text-[clamp(1.7rem,2.6vw,2.3rem)] font-normal leading-[1.15] tracking-[-0.01em] text-ink">
                    {note.title}
                  </h3>

                  <p className="mt-5 line-clamp-2 text-[15px] leading-[1.68] text-ink-secondary">
                    {note.excerpt}
                  </p>
                </div>

                <div className="mt-10 border-t border-hairline pt-6">
                  <button
                    type="button"
                    onClick={(event) => {
                      lastTriggerRef.current = event.currentTarget;
                      setActiveNote(note);
                    }}
                    className="group inline-flex cursor-pointer items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink transition-colors hover:text-accent-gully focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ink"
                  >
                    <span>Read Essay</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Distraction-free Reading Modal */}
      <AnimatePresence>
        {activeNote ? (
          <m.div
            key="note-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setActiveNote(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm sm:p-6"
            role="presentation"
          >
            <m.div
              key={activeNote.id}
              role="dialog"
              aria-modal="true"
              aria-labelledby="essay-modal-title"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-[680px] overflow-y-auto border border-hairline bg-paper p-8 sm:p-12"
            >
              <div className="flex items-start justify-between gap-6 border-b border-hairline pb-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-secondary sm:text-[11px]">
                    {activeNote.publishedLabel.toUpperCase()} ·{" "}
                    {activeNote.kicker.toUpperCase()}
                  </p>
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
                    {activeNote.readingTime.toUpperCase()}
                  </p>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setActiveNote(null)}
                  aria-label="Close essay modal"
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-hairline text-ink transition-colors hover:border-ink hover:bg-surface focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <X className="h-4 w-4" strokeWidth={1.25} aria-hidden="true" />
                </button>
              </div>

              <h3
                id="essay-modal-title"
                className="mt-8 font-serif text-[clamp(1.9rem,3.4vw,2.65rem)] font-normal leading-[1.12] tracking-[-0.015em] text-ink"
              >
                {activeNote.title}
              </h3>

              <div className="mt-8 space-y-6 text-[16px] leading-[1.82] text-ink/90">
                {activeNote.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-12 flex items-center justify-between border-t border-hairline pt-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-secondary">
                  SHRUTI SHINDE · MUMBAI
                </span>
                <button
                  type="button"
                  onClick={() => setActiveNote(null)}
                  className="cursor-pointer font-mono text-[11px] uppercase tracking-[0.16em] text-ink underline underline-offset-4 transition-colors hover:text-accent-gully"
                >
                  Close Essay
                </button>
              </div>
            </m.div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

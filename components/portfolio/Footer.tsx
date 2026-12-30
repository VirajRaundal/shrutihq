"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download } from "lucide-react";
import {
  EDUCATION_AND_CERTIFICATIONS,
  EXPERIENCE_LEDGER,
  LANGUAGES,
  PORTFOLIO_PROFILE,
} from "@/data/portfolio";
import { DossierButton } from "@/components/dossier/DossierButton";
import { trackEvent } from "@/lib/track";
import { Reveal } from "./Reveal";

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopied(true);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = PORTFOLIO_PROFILE.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
    }

    trackEvent({
      event: "high_intent_action",
      route: "/",
      meta: { action: "copy_email" },
    });
    window.setTimeout(() => setCopied(false), 2500);
  };

  return (
    <footer
      id="credentials"
      className="scroll-mt-16 border-t border-hairline bg-paper"
    >
      <div className="mx-auto max-w-[1320px] px-5 pt-24 pb-20 sm:px-8 lg:px-12 lg:pt-36 lg:pb-24">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-secondary">
            04 / INDEX &amp; CONTACT
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Left Ledger: Experience, Education & Certifications, Languages */}
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.08] tracking-[-0.015em] text-ink">
                Credentials Ledger
              </h2>
            </Reveal>

            {/* Experience */}
            <div className="mt-10 border-t border-hairline pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-secondary">
                EXPERIENCE
              </p>
              <div className="mt-5 divide-y divide-hairline">
                {EXPERIENCE_LEDGER.map((entry) => (
                  <div
                    key={entry.id}
                    className="grid grid-cols-1 gap-2 py-5 first:pt-0 sm:grid-cols-12 sm:gap-4"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-secondary sm:col-span-4">
                      {entry.period}
                    </p>
                    <div className="sm:col-span-8">
                      <p className="text-[15.5px] font-medium text-ink">
                        {entry.organization} — {entry.role}
                      </p>
                      <p className="mt-1.5 text-[13.5px] leading-[1.6] text-ink-secondary">
                        {entry.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Certifications */}
            <div className="mt-10 border-t border-hairline pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-secondary">
                EDUCATION &amp; CERTIFICATIONS
              </p>
              <div className="mt-5 divide-y divide-hairline">
                {EDUCATION_AND_CERTIFICATIONS.map((cred) => {
                  const isHighlighted =
                    cred.id === "cred-lvmh" || cred.id === "cred-bmm";
                  return (
                    <div
                      key={cred.id}
                      className="grid grid-cols-1 gap-1.5 py-4 first:pt-0 sm:grid-cols-12 sm:gap-4"
                    >
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-secondary sm:col-span-4">
                        {cred.date}
                      </p>
                      <div className="sm:col-span-8">
                        <p className="text-[15px] font-medium text-ink">
                          {cred.title}
                        </p>
                        {cred.distinction ? (
                          <p
                            className={[
                              "mt-1 font-mono text-[10px] uppercase tracking-[0.14em]",
                              isHighlighted
                                ? "text-accent-gully"
                                : "text-ink-secondary",
                            ].join(" ")}
                          >
                            {cred.distinction}
                          </p>
                        ) : null}
                        <p className="mt-1 text-[13px] text-ink-secondary">
                          {cred.institution}
                          {cred.location ? `, ${cred.location}` : ""}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Languages */}
            <div className="mt-10 border-t border-hairline pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-secondary">
                LANGUAGES
              </p>
              <p className="mt-3 font-serif text-xl font-normal text-ink">
                {LANGUAGES.join(" · ")}
              </p>
            </div>
          </div>

          {/* Right Column: Direct Contact Actions */}
          <div className="lg:col-span-5 lg:border-l lg:border-hairline lg:pl-12">
            <Reveal delay={0.08}>
              <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.08] tracking-[-0.015em] text-ink">
                Direct Inquiries
              </h2>
              <p className="mt-5 max-w-md text-[14.5px] leading-[1.7] text-ink-secondary">
                Available for select PR leadership mandates, cultural launch
                advisory, and executive positioning conversations out of Mumbai.
              </p>

              {/* Click-to-copy email button */}
              <div className="mt-10 border border-hairline bg-surface/50 p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-secondary">
                  DIRECT EMAIL
                </p>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="mt-2.5 flex w-full cursor-pointer items-center justify-between gap-4 text-left focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ink"
                  aria-label={
                    copied
                      ? "Email address copied to clipboard"
                      : `Copy ${PORTFOLIO_PROFILE.email} to clipboard`
                  }
                >
                  <span className="break-all font-serif text-2xl font-normal text-ink sm:text-[26px]">
                    {PORTFOLIO_PROFILE.email}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-ink-secondary">
                    {copied ? (
                      <>
                        <span className="text-accent-gully">Copied</span>
                        <Check
                          className="h-3.5 w-3.5 text-accent-gully"
                          strokeWidth={1.25}
                          aria-hidden="true"
                        />
                      </>
                    ) : (
                      <>
                        <span>Copy</span>
                        <Copy
                          className="h-3.5 w-3.5"
                          strokeWidth={1.25}
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </span>
                </button>
                <span className="sr-only" role="status" aria-live="polite">
                  {copied ? "Email copied to clipboard." : ""}
                </span>
              </div>

              {/* Action Ledger */}
              <div className="mt-8 divide-y divide-hairline border-y border-hairline">
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  onClick={() =>
                    trackEvent({
                      event: "high_intent_action",
                      route: "/",
                      meta: { action: "send_email" },
                    })
                  }
                  className="group flex items-center justify-between py-4 text-[14px] text-ink transition-colors hover:text-accent-gully"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
                    Send Email
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.25}
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={PORTFOLIO_PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-4 text-[14px] text-ink transition-colors hover:text-accent-gully"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
                    LinkedIn
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.25}
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={PORTFOLIO_PROFILE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent({
                      event: "high_intent_action",
                      route: "/",
                      meta: { action: "whatsapp" },
                    })
                  }
                  className="group flex items-center justify-between py-4 text-[14px] text-ink transition-colors hover:text-accent-gully"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
                    WhatsApp · {PORTFOLIO_PROFILE.phone}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.25}
                    aria-hidden="true"
                  />
                </a>

                <DossierButton
                  route="/"
                  className="group flex items-center justify-between py-4 text-[14px] text-ink transition-colors hover:text-accent-gully"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
                    Download Resume (PDF)
                  </span>
                  <Download
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    strokeWidth={1.25}
                    aria-hidden="true"
                  />
                </DossierButton>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Colophon Bar */}
      <div className="border-t border-hairline">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-3 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-secondary sm:text-[11px]">
            © 2026 SHRUTI SHINDE · MUMBAI
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-secondary sm:text-[11px]">
            TYPESET IN CORMORANT GARAMOND &amp; INTER
          </p>
        </div>
      </div>
    </footer>
  );
}

import type { Metadata } from "next";
import {
  CASE_STUDIES,
  EDUCATION_AND_CERTIFICATIONS,
  EXPERIENCE_LEDGER,
  HEADLINE_METRICS,
  LANGUAGES,
  PORTFOLIO_PROFILE,
} from "@/data/portfolio";
import { PrintToolbar } from "@/components/dossier/PrintToolbar";

export const metadata: Metadata = {
  title: "Shruti Shinde — 1-Page PR Resume (PDF)",
  description:
    "Printable A4 executive summary and PR credentials resume for Shruti Shinde.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function PrintDossierPage() {
  return (
    <div className="min-h-screen bg-surface/60 text-ink print:min-h-0 print:bg-white">
      <PrintToolbar />

      {/* Explicit A4 @page styling */}
      <style>{`
        @media print {
          @page {
            size: A4;
            margin: 12mm;
          }
          html, body {
            background: #FFFFFF !important;
            color: #141414 !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
        }
      `}</style>

      <main className="mx-auto my-4 w-full max-w-[210mm] border border-hairline bg-paper p-6 sm:my-8 sm:p-[13mm] print:my-0 print:max-w-none print:border-0 print:bg-white print:p-0">
        {/* Masthead */}
        <header className="flex flex-col justify-between gap-4 border-b border-ink pb-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[8.5pt] uppercase tracking-[0.2em] text-ink-secondary">
              PR STRATEGY · EARNED MEDIA · CULTURAL POSITIONING
            </p>
            <h1 className="mt-1 font-serif text-[32pt] font-normal leading-[0.95] tracking-[-0.02em] text-ink">
              {PORTFOLIO_PROFILE.name}
            </h1>
          </div>

          <div className="space-y-0.5 text-left font-mono text-[7.5pt] leading-[1.45] tracking-[0.04em] text-ink-secondary sm:text-right">
            <p className="text-ink">{PORTFOLIO_PROFILE.location}</p>
            <p>{PORTFOLIO_PROFILE.email}</p>
            <p>{PORTFOLIO_PROFILE.phone}</p>
            <p>linkedin.com/in/shruti-s-49bb23215</p>
            <p>{PORTFOLIO_PROFILE.domain}</p>
          </div>
        </header>

        {/* Executive Summary */}
        <section className="border-b border-hairline py-3.5">
          <p className="text-[8.8pt] leading-[1.52] text-ink/90">
            Mumbai-based communications strategist with nearly four years
            leading integrated PR, cultural positioning, and earned media at
            Archetype across OTT, live sport, gaming, consumer tech,
            infrastructure, and aspirational real estate. Known for translating
            complex business and cultural mandates into sharp editorial narratives
            for national Tier-1 desks—supported by{" "}
            <span className="font-medium">INSIDE LVMH</span> luxury industry
            certification.
          </p>
        </section>

        {/* Metrics Strip */}
        <section className="grid grid-cols-2 gap-y-3 border-b border-hairline py-3 sm:grid-cols-4 sm:gap-y-0 print:grid-cols-4 print:gap-y-0">
          {HEADLINE_METRICS.map((metric, idx) => (
            <div
              key={metric.id}
              className={[
                idx % 2 === 1 ? "border-l border-hairline pl-3" : "pr-3",
                idx > 0 ? "sm:border-l sm:border-hairline sm:pl-3 print:border-l print:border-hairline print:pl-3" : "sm:pr-3 print:pr-3",
              ].join(" ")}
            >
              <p className="font-serif text-[17pt] font-medium leading-none text-ink">
                {metric.value}
              </p>
              <p className="mt-1 font-mono text-[6.5pt] uppercase leading-[1.25] tracking-[0.08em] text-ink-secondary">
                {metric.label}
              </p>
            </div>
          ))}
        </section>

        {/* Main 2-Column Body */}
        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-12 print:grid-cols-12">
          {/* Left Column: Experience */}
          <div className="sm:col-span-8 print:col-span-8">
            <h2 className="font-mono text-[7.5pt] font-medium uppercase tracking-[0.2em] text-accent-gully">
              EXPERIENCE
            </h2>
            <div className="mt-2.5 space-y-4">
              {EXPERIENCE_LEDGER.map((entry) => (
                <article
                  key={entry.id}
                  className="border-t border-hairline pt-2.5 first:border-t-0 first:pt-0"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-[12.5pt] font-semibold leading-tight text-ink">
                      {entry.organization}{" "}
                      <span className="font-normal italic text-ink-secondary">
                        — {entry.role}
                      </span>
                    </h3>
                    <span className="shrink-0 font-mono text-[6.8pt] uppercase tracking-[0.08em] text-ink-secondary">
                      {entry.period}
                    </span>
                  </div>
                  <p className="mt-1 text-[8pt] leading-[1.42] text-ink-secondary">
                    {entry.summary}
                  </p>
                  <ul className="mt-1.5 space-y-1">
                    {entry.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[8pt] leading-[1.38] text-ink"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[6px] h-px w-2 shrink-0 bg-ink-secondary"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            {/* Selected Mandates */}
            <div className="mt-5 border-t border-hairline pt-3.5">
              <h2 className="font-mono text-[7.5pt] font-medium uppercase tracking-[0.2em] text-accent-gully">
                SELECTED MANDATES
              </h2>
              <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3 print:grid-cols-3">
                {CASE_STUDIES.map((study) => (
                  <div key={study.id} className="border-t border-hairline pt-2">
                    <p className="font-mono text-[6.5pt] uppercase tracking-[0.12em] text-ink-secondary">
                      {study.index} · {study.headlineStat.value}
                    </p>
                    <p className="mt-0.5 font-serif text-[10.5pt] font-medium leading-tight text-ink">
                      {study.title}
                    </p>
                    <p className="mt-1 text-[7.2pt] leading-[1.35] text-ink-secondary">
                      {study.clients.join(", ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Education, Credentials, Media Desks, Languages */}
          <aside className="space-y-4 border-t border-hairline pt-4 sm:col-span-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0 print:col-span-4 print:border-l print:border-t-0 print:pl-5 print:pt-0">
            <section>
              <h2 className="font-mono text-[7.5pt] font-medium uppercase tracking-[0.2em] text-accent-gully">
                EDUCATION &amp; CERTIFICATIONS
              </h2>
              <div className="mt-2.5 space-y-3">
                {EDUCATION_AND_CERTIFICATIONS.map((cred) => (
                  <div key={cred.id}>
                    <p className="font-mono text-[6.5pt] uppercase tracking-[0.1em] text-ink-secondary">
                      {cred.date}
                    </p>
                    <p className="mt-0.5 text-[8.3pt] font-medium leading-snug text-ink">
                      {cred.title}
                    </p>
                    <p className="text-[7.5pt] leading-[1.32] text-ink-secondary">
                      {cred.institution}
                      {cred.location ? `, ${cred.location}` : ""}
                    </p>
                    {cred.distinction ? (
                      <p className="mt-0.5 font-mono text-[6.4pt] uppercase tracking-[0.08em] text-accent-gully">
                        {cred.distinction}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </section>

            <section className="border-t border-hairline pt-3">
              <h2 className="font-mono text-[7.5pt] font-medium uppercase tracking-[0.2em] text-accent-gully">
                KEY PRESS DESKS
              </h2>
              <p className="mt-1.5 text-[7.8pt] leading-[1.48] text-ink">
                Variety · The Hollywood Reporter India · Forbes India · Fortune
                India · The Economic Times · Mint · Hindustan Times · Financial
                Express
              </p>
            </section>

            <section className="border-t border-hairline pt-3">
              <h2 className="font-mono text-[7.5pt] font-medium uppercase tracking-[0.2em] text-accent-gully">
                CORE CAPABILITIES
              </h2>
              <p className="mt-1.5 text-[7.8pt] leading-[1.48] text-ink">
                Earned Media Strategy · Executive &amp; Founder Profiling ·
                Cultural Launch Pacing · Tentpole &amp; Event PR · New Business
                Pitch Leadership · Team Management (4–5)
              </p>
            </section>

            <section className="border-t border-hairline pt-3">
              <h2 className="font-mono text-[7.5pt] font-medium uppercase tracking-[0.2em] text-accent-gully">
                LANGUAGES
              </h2>
              <p className="mt-1 font-serif text-[11pt] text-ink">
                {LANGUAGES.join(" · ")}
              </p>
            </section>
          </aside>
        </div>

        {/* Bottom Rule */}
        <footer className="mt-5 flex flex-col gap-1 border-t border-hairline pt-2.5 font-mono text-[6.5pt] uppercase tracking-[0.16em] text-ink-secondary sm:flex-row sm:items-center sm:justify-between print:flex-row print:items-center print:justify-between">
          <span>SHRUTI SHINDE · PR RESUME</span>
          <span>UPDATED DECEMBER 2026 · {PORTFOLIO_PROFILE.domain.toUpperCase()}</span>
        </footer>
      </main>
    </div>
  );
}

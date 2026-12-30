import Image from "next/image";
import { HEADLINE_METRICS, PORTFOLIO_PROFILE } from "@/data/portfolio";
import { Reveal } from "./Reveal";

interface HeroProps {
  portraitSrc: string;
}

export function Hero({ portraitSrc }: HeroProps) {
  return (
    <section id="top" className="bg-paper">
      <div className="mx-auto max-w-[1320px] px-5 pb-16 pt-16 sm:px-8 sm:pt-20 md:pb-24 md:pt-24 lg:px-12 lg:pb-28 lg:pt-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-secondary">
                PR STRATEGY · EARNED MEDIA · CULTURAL POSITIONING · MUMBAI
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="mt-6 font-serif text-[clamp(2.6rem,4.8vw,4.4rem)] font-normal leading-[1.04] tracking-[-0.02em] text-ink">
                Turning founders, entertainment properties, and consumer brands
                into{" "}
                <span className="italic font-normal">
                  Tier-1 cultural narratives.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-8 max-w-xl text-[15px] leading-[1.72] text-ink-secondary sm:text-base">
                Nearly four years leading integrated communications at Archetype
                across OTT, gaming, consumer tech, and lifestyle—certified by
                INSIDE LVMH.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-10 flex flex-wrap items-center gap-x-9 gap-y-4">
                <a
                  href="#press-room"
                  className="group inline-flex items-center gap-2 border-b border-ink pb-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink transition-colors hover:border-accent-gully hover:text-accent-gully"
                >
                  <span>Explore The Press Room</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-300 group-hover:translate-y-0.5"
                  >
                    ↓
                  </span>
                </a>
                <a
                  href="#credentials"
                  className="group inline-flex items-center gap-2 border-b border-hairline pb-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-secondary transition-colors hover:border-ink hover:text-ink"
                >
                  <span>Direct Contact</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-300 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <figure className="w-full max-w-[440px] lg:ml-auto">
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-hairline bg-surface">
                  <Image
                    src={portraitSrc}
                    alt={PORTFOLIO_PROFILE.portraitAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover grayscale contrast-[1.06]"
                  />
                </div>
                <figcaption className="mt-3.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-secondary sm:text-[11px]">
                  FIG. 01 — SHRUTI SHINDE · MUMBAI, INDIA
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>

      {/* 4-Column Bordered Proof Strip */}
      <div className="border-y border-hairline bg-paper">
        <div className="mx-auto grid max-w-[1320px] grid-cols-2 lg:grid-cols-4">
          {HEADLINE_METRICS.map((metric, idx) => (
            <Reveal
              key={metric.id}
              delay={idx * 0.05}
              className={[
                "px-5 py-8 sm:px-8 lg:px-10 lg:py-11",
                // Crisp hairline separators on 2-col (mobile/tablet) and 4-col (desktop)
                idx % 2 === 1 ? "border-l border-hairline" : "",
                idx >= 2 ? "border-t border-hairline lg:border-t-0" : "",
                idx > 0 ? "lg:border-l lg:border-hairline" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <p className="font-serif text-[clamp(1.75rem,3vw,2.65rem)] font-normal leading-[1.05] tracking-[-0.015em] text-ink">
                {metric.value}
              </p>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary sm:text-[11px]">
                {metric.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

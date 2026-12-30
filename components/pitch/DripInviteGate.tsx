"use client";

import Link from "next/link";
import { useState } from "react";
import { m } from "framer-motion";
import { Lock } from "lucide-react";
import type { PitchInviteGate } from "@/data/pitches/types";

export type UnlockMethod = "code" | "query_param" | "guest_pass";

interface DripInviteGateProps {
  gate: PitchInviteGate;
  onUnlock: (method: UnlockMethod) => void;
}

export function DripInviteGate({ gate, onUnlock }: DripInviteGateProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isShaking, setIsShaking] = useState(false);

  const accepted = (gate.acceptedCodes ?? []).map((entry) =>
    entry.trim().toUpperCase()
  );

  const triggerInvalid = () => {
    setError(
      "Code not recognized. Try the first word of your legal entity (or use Guest Pass below)."
    );
    setIsShaking(true);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalized = code.trim().toUpperCase();

    if (normalized && accepted.includes(normalized)) {
      setError(null);
      onUnlock("code");
      return;
    }

    triggerInvalid();
  };

  return (
    <m.div
      key="drip-invite-gate"
      initial={{ y: 0, opacity: 1 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{
        y: "-100%",
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="drip-gate-heading"
      className="fixed inset-0 z-50 flex min-h-screen flex-col overflow-y-auto bg-obsidian text-chalk"
    >
      {/* Top Bar Escape Hatch */}
      <div className="flex items-center justify-end px-5 py-6 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-chalk-muted transition-colors hover:text-chalk sm:text-[11px]"
        >
          <span aria-hidden="true">←</span>
          <span>Full Portfolio</span>
        </Link>
      </div>

      {/* Centered Obsidian Lockup */}
      <div className="mx-auto flex w-full max-w-[580px] flex-1 flex-col items-center justify-center px-6 pb-20 pt-8 text-center">
        <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-accent-drip sm:text-[11px]">
          <Lock className="h-3 w-3" strokeWidth={1.25} aria-hidden="true" />
          <span>{gate.eyebrow ?? "PRIVATE ACCESS"}</span>
        </div>

        <h1
          id="drip-gate-heading"
          className="mt-7 font-serif text-[clamp(2.6rem,6vw,4.5rem)] font-normal leading-[1.03] tracking-[-0.02em] text-chalk"
        >
          {gate.heading}
        </h1>

        <p className="mt-6 max-w-md text-[15px] leading-[1.7] text-chalk-muted">
          {gate.subcopy}
        </p>

        {/* Minimalist Bottom-Bordered Input + Sharp Button */}
        <m.form
          onSubmit={handleSubmit}
          animate={isShaking ? { x: [-6, 6, -4, 4, 0] } : { x: 0 }}
          transition={{ duration: 0.36, ease: "easeOut" }}
          onAnimationComplete={() => {
            if (isShaking) setIsShaking(false);
          }}
          className="mt-12 flex w-full max-w-[440px] flex-col gap-5 sm:flex-row sm:items-end sm:gap-4"
          noValidate
        >
          <div className="flex-1 text-left">
            <label htmlFor="drip-invite-code" className="sr-only">
              Invite Code
            </label>
            <input
              id="drip-invite-code"
              name="inviteCode"
              type="text"
              value={code}
              onChange={(event) => {
                setCode(event.target.value);
                if (error) setError(null);
              }}
              placeholder={gate.placeholder ?? "ENTER INVITE CODE"}
              autoCapitalize="characters"
              autoCorrect="off"
              autoComplete="off"
              spellCheck={false}
              className="w-full rounded-none border-b border-obsidian-border bg-transparent px-0 py-3 font-mono text-[16px] uppercase tracking-[0.2em] text-chalk placeholder:text-chalk-muted/65 transition-colors focus:border-accent-drip focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="shrink-0 cursor-pointer rounded-none border border-accent-drip bg-transparent px-6 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent-drip transition-colors hover:bg-accent-drip hover:text-obsidian focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent-drip"
          >
            {gate.buttonLabel ?? "UNLOCK MEMO"}
          </button>
        </m.form>

        {/* Hint / Validation Feedback */}
        <div className="mt-5 min-h-[44px] max-w-[440px]">
          {error ? (
            <p
              role="alert"
              className="font-mono text-[11px] leading-[1.6] tracking-[0.06em] text-accent-drip"
            >
              {error}
            </p>
          ) : gate.hint ? (
            <p className="font-mono text-[11px] tracking-[0.08em] text-chalk-muted">
              {gate.hint}
            </p>
          ) : null}
        </div>

        {/* Zero-Friction Guest Pass */}
        <div className="mt-10 border-t border-obsidian-border pt-7">
          <button
            type="button"
            onClick={() => onUnlock("guest_pass")}
            className="group cursor-pointer font-mono text-[11px] tracking-[0.1em] text-chalk-muted transition-colors hover:text-chalk focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent-drip"
          >
            <span>
              {gate.guestPassLabel ??
                "Forwarded this link? Unlock with Guest Pass →"}
            </span>
          </button>
        </div>
      </div>
    </m.div>
  );
}

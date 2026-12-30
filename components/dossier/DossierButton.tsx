"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import {
  HAS_STATIC_PDF,
  STATIC_PDF_PATH,
} from "@/data/portfolio";
import { trackEvent } from "@/lib/track";

interface DossierButtonProps {
  route: string;
  className?: string;
  children: ReactNode;
  actionLabel?: string;
}

export function DossierButton({
  route,
  className,
  children,
  actionLabel = "download_resume",
}: DossierButtonProps) {
  const handleClick = () => {
    trackEvent({
      event: "high_intent_action",
      route,
      meta: { action: actionLabel },
    });
  };

  if (HAS_STATIC_PDF) {
    return (
      <a
        href={STATIC_PDF_PATH}
        download="Shruti-Shinde-PR-Resume.pdf"
        onClick={handleClick}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href="/print-dossier" onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}

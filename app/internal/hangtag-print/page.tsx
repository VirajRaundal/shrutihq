import type { Metadata } from "next";
import { HangtagPrintStudio } from "@/components/internal/HangtagPrintStudio";

export const metadata: Metadata = {
  title: "Internal Press Sheet — Gully Labs Die-Cut Hangtag (65×125mm)",
  description: "Print-ready luxury die-cut sneaker hangtag with Level-H QR code.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function HangtagPrintPage() {
  return <HangtagPrintStudio />;
}

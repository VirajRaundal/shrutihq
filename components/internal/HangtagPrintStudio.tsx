"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import QRCode from "qrcode";
import { Download } from "lucide-react";

const DEFAULT_ORIGIN = "https://shrutishinde.com";
const DEFAULT_PATH = "/gully-labs?src=hangtag";
const QUIET_ZONE_MODULES = 3;

function buildQrUrl(rawInput: string): string {
  const trimmed = rawInput.trim();
  if (!trimmed) return `${DEFAULT_ORIGIN}${DEFAULT_PATH}`;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  const cleanedOrigin = trimmed.replace(/\/+$/, "");
  return `https://${cleanedOrigin}${DEFAULT_PATH}`;
}

interface QrSvgData {
  viewBoxSize: number;
  pathD: string;
}

function generateLevelHQrPath(url: string): QrSvgData {
  const qr = QRCode.create(url, { errorCorrectionLevel: "H" });
  const moduleCount = qr.modules.size;
  const totalSize = moduleCount + QUIET_ZONE_MODULES * 2;
  const segments: string[] = [];

  for (let row = 0; row < moduleCount; row += 1) {
    for (let col = 0; col < moduleCount; col += 1) {
      if (qr.modules.get(row, col)) {
        const x = col + QUIET_ZONE_MODULES;
        const y = row + QUIET_ZONE_MODULES;
        segments.push(`M${x},${y}h1v1h-1z`);
      }
    }
  }

  return {
    viewBoxSize: totalSize,
    pathD: segments.join(""),
  };
}

function CropMarks() {
  const markClass = "pointer-events-none absolute bg-ink/50 print:bg-ink";
  return (
    <>
      {/* Top-left */}
      <span
        aria-hidden="true"
        className={`${markClass} -left-[5mm] top-0 h-px w-[3.5mm]`}
      />
      <span
        aria-hidden="true"
        className={`${markClass} -top-[5mm] left-0 h-[3.5mm] w-px`}
      />
      {/* Top-right */}
      <span
        aria-hidden="true"
        className={`${markClass} -right-[5mm] top-0 h-px w-[3.5mm]`}
      />
      <span
        aria-hidden="true"
        className={`${markClass} -top-[5mm] right-0 h-[3.5mm] w-px`}
      />
      {/* Bottom-left */}
      <span
        aria-hidden="true"
        className={`${markClass} -left-[5mm] bottom-0 h-px w-[3.5mm]`}
      />
      <span
        aria-hidden="true"
        className={`${markClass} -bottom-[5mm] left-0 h-[3.5mm] w-px`}
      />
      {/* Bottom-right */}
      <span
        aria-hidden="true"
        className={`${markClass} -right-[5mm] bottom-0 h-px w-[3.5mm]`}
      />
      <span
        aria-hidden="true"
        className={`${markClass} -bottom-[5mm] right-0 h-[3.5mm] w-px`}
      />
    </>
  );
}

function EyeletGuide() {
  return (
    <div
      aria-label="6mm cotton-cord eyelet punch guide"
      className="relative mx-auto flex items-center justify-center"
      style={{ width: "6mm", height: "6mm" }}
    >
      <div
        className="h-full w-full rounded-full border border-dashed border-ink/45"
        style={{ borderWidth: "0.25mm" }}
      />
      <span
        aria-hidden="true"
        className="absolute h-px w-[3mm] bg-ink/35"
      />
      <span
        aria-hidden="true"
        className="absolute h-[3mm] w-px bg-ink/35"
      />
    </div>
  );
}

export function HangtagPrintStudio() {
  const [domainInput, setDomainInput] = useState(DEFAULT_ORIGIN);

  const targetUrl = useMemo(() => buildQrUrl(domainInput), [domainInput]);
  const qrData = useMemo(() => generateLevelHQrPath(targetUrl), [targetUrl]);

  const handleDownloadQrSvg = () => {
    const svgSource = [
      `<?xml version="1.0" encoding="UTF-8"?>`,
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${qrData.viewBoxSize} ${qrData.viewBoxSize}" width="30mm" height="30mm" shape-rendering="crispEdges">`,
      `<rect width="${qrData.viewBoxSize}" height="${qrData.viewBoxSize}" fill="#FFFFFF"/>`,
      `<path d="${qrData.pathD}" fill="#141414"/>`,
      `</svg>`,
    ].join("");

    const blob = new Blob([svgSource], { type: "image/svg+xml;charset=utf-8" });
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = "gully-labs-hangtag-qr-level-h.svg";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(objectUrl);
  };

  return (
    <div className="min-h-screen bg-surface/70 text-ink print:min-h-0 print:bg-white">
      {/* Press Sheet Page Sizing */}
      <style>{`
        @media print {
          @page {
            size: A4 landscape;
            margin: 14mm;
          }
          html, body {
            background: #FFFFFF !important;
            color: #141414 !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
        }
      `}</style>

      {/* Screen-Only Toolbar */}
      <header className="print:hidden sticky top-0 z-40 border-b border-hairline bg-paper/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-5 py-3.5 md:flex-row md:items-center md:justify-between md:gap-6">
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary transition-colors hover:text-ink sm:text-[11px]"
            >
              <span aria-hidden="true">←</span>
              <span>Portfolio</span>
            </Link>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-gully md:hidden">
              INTERNAL PRESS SHEET
            </span>
          </div>

          <div className="flex flex-1 flex-col gap-2 md:max-w-[460px] md:flex-row md:items-center">
            <label
              htmlFor="hangtag-domain-input"
              className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary"
            >
              QR Target
            </label>
            <input
              id="hangtag-domain-input"
              type="text"
              value={domainInput}
              onChange={(event) => setDomainInput(event.target.value)}
              placeholder="https://shrutishinde.com"
              className="w-full rounded-none border border-hairline bg-white px-3 py-1.5 font-mono text-[14px] text-ink focus:border-ink focus:outline-none sm:text-[12px]"
            />
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadQrSvg}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-none border border-ink bg-transparent px-3.5 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-paper sm:text-[11px]"
            >
              <Download
                className="h-3.5 w-3.5"
                strokeWidth={1.25}
                aria-hidden="true"
              />
              <span>QR SVG</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-none bg-ink px-4 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-paper transition-colors hover:bg-[#2A2927] sm:text-[11px]"
            >
              <Download
                className="h-3.5 w-3.5"
                strokeWidth={1.25}
                aria-hidden="true"
              />
              <span>Print / Export Press PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Press Artboard */}
      <main className="mx-auto flex max-w-[1200px] flex-col items-center justify-center px-5 py-12 sm:py-16 print:max-w-none print:px-0 print:py-[12mm]">
        {/* Screen-only Live Encoded URL Note */}
        <p className="print:hidden mb-10 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
          ENCODING LEVEL H · <span className="text-ink normal-case tracking-normal">{targetUrl}</span>
        </p>

        {/* Front & Back Die-Cut Tags (Exact 65mm × 125mm physical dimensions) */}
        <div className="flex flex-col items-center gap-16 md:flex-row md:items-start md:gap-[22mm] print:flex-row print:items-start print:gap-[20mm]">
          {/* FRONT SIDE */}
          <div className="flex flex-col items-center gap-4">
            <span className="print:hidden font-mono text-[10px] uppercase tracking-[0.2em] text-ink-secondary">
              SIDE A — FRONT (65 × 125 MM)
            </span>

            <div className="relative">
              <CropMarks />
              <section
                aria-label="Hangtag front side"
                className="flex flex-col justify-between border border-hairline bg-paper text-ink"
                style={{
                  width: "65mm",
                  height: "125mm",
                  padding: "7mm 6mm 8mm 6mm",
                }}
              >
                {/* Eyelet + Top Micro-Text */}
                <div className="flex flex-col items-center gap-[5mm]">
                  <EyeletGuide />
                  <p className="text-center font-mono text-[5.4pt] uppercase tracking-[0.18em] text-ink-secondary">
                    MUMBAI → SECTOR 4, NOIDA
                  </p>
                </div>

                {/* Centered Serif Statement */}
                <div className="flex flex-col items-center text-center">
                  <span
                    aria-hidden="true"
                    className="mb-[5mm] block h-px w-[12mm] bg-accent-gully"
                  />
                  <h1 className="font-serif text-[20pt] font-medium leading-[1.06] tracking-[-0.015em] text-ink">
                    Craft Over Hype.
                  </h1>
                  <p className="mt-[2.5mm] font-serif text-[13pt] italic leading-[1.2] text-ink">
                    Earned Media Over 35% CAC.
                  </p>
                  <span
                    aria-hidden="true"
                    className="mt-[5mm] block h-px w-[12mm] bg-accent-gully"
                  />
                </div>

                {/* Bottom Mono Line */}
                <div className="border-t border-hairline pt-[3.5mm] text-center">
                  <p className="font-mono text-[5.2pt] uppercase leading-[1.5] tracking-[0.16em] text-ink-secondary">
                    PREPARED FOR
                    <br />
                    <span className="text-ink">
                      ARJUN SINGH &amp; ANIMESH MISHRA
                    </span>
                  </p>
                </div>
              </section>
            </div>
          </div>

          {/* BACK SIDE */}
          <div className="flex flex-col items-center gap-4">
            <span className="print:hidden font-mono text-[10px] uppercase tracking-[0.2em] text-ink-secondary">
              SIDE B — BACK (65 × 125 MM)
            </span>

            <div className="relative">
              <CropMarks />
              <section
                aria-label="Hangtag back side"
                className="flex flex-col justify-between border border-hairline bg-paper text-ink"
                style={{
                  width: "65mm",
                  height: "125mm",
                  padding: "7mm 6mm 8mm 6mm",
                }}
              >
                {/* Eyelet + Editorial Note */}
                <div className="flex flex-col items-center">
                  <EyeletGuide />

                  <p className="mt-[6.5mm] text-center font-serif text-[9.6pt] italic leading-[1.42] text-ink">
                    “Gully Labs built a 100-artisan moat nobody else in Indian
                    streetwear can copy. Here is a 3-minute blueprint on turning
                    that craft into global design press and organic demand.”
                  </p>

                  <span
                    aria-hidden="true"
                    className="mt-[4mm] block h-px w-[10mm] bg-accent-gully"
                  />

                  <p className="mt-[3.5mm] text-center font-mono text-[4.8pt] uppercase leading-[1.55] tracking-[0.12em] text-ink-secondary">
                    — Shruti Shinde · PR &amp; Cultural Positioning
                    <br />
                    <span className="text-accent-gully">INSIDE LVMH</span>
                  </p>
                </div>

                {/* High-Contrast 30mm × 30mm Level-H QR Code */}
                <div className="flex flex-col items-center">
                  <div
                    className="border border-hairline bg-white"
                    style={{ width: "30mm", height: "30mm" }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox={`0 0 ${qrData.viewBoxSize} ${qrData.viewBoxSize}`}
                      width="100%"
                      height="100%"
                      shapeRendering="crispEdges"
                      role="img"
                      aria-label={`QR code linking to ${targetUrl}`}
                      className="block h-full w-full"
                    >
                      <rect
                        width={qrData.viewBoxSize}
                        height={qrData.viewBoxSize}
                        fill="#FFFFFF"
                      />
                      <path d={qrData.pathD} fill="#141414" />
                    </svg>
                  </div>

                  <p className="mt-[3.5mm] text-center font-mono text-[4.8pt] uppercase leading-[1.45] tracking-[0.14em] text-ink">
                    SCAN FOR PRIVATE BRIEFING
                    <br />
                    <span className="text-ink-secondary">· /GULLY-LABS ·</span>
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>

        {/* Print Sheet Production Specification Footer */}
        <footer className="mt-14 w-full max-w-[152mm] border-t border-hairline pt-4 text-center font-mono text-[6.5pt] uppercase leading-[1.6] tracking-[0.16em] text-ink-secondary print:mt-[12mm]">
          TRIM: 65 × 125 MM · EYELET: Ø 6 MM COTTON CORD · STOCK: 400–600 GSM
          UNCOATED COTTON (#F7F5F0) · INK: #141414 + #A63D2F · QR: LEVEL H (30 ×
          30 MM)
        </footer>
      </main>
    </div>
  );
}

# shrutishinde.com

Luxury-editorial PR & Communications monograph and private, account-based pitch room platform built with Next.js 16 (App Router, TypeScript, Tailwind CSS v4, Framer Motion).

## Architecture

- `/` — Public editorial portfolio (strictly isolated from all unlisted pitch rooms).
- `/gully-labs` — Unlisted paper-craft pitch briefing (`#A63D2F` terracotta accent) with `?src=hangtag` personalization.
- `/drip-club` — Unlisted obsidian velvet pitch memo (`#C8B282` champagne accent) behind a Reverse-Invite Gate (`?code=AUDACITY` auto-unlock + Guest Pass).
- `/print-dossier` — Print-tuned, single-page A4 editorial PDF resume matching the site's typography and palette.
- `/api/track` — Lightweight webhook telemetry with Vercel geo headers, bot filtering, and Telegram/Discord/Slack alerts.
- `proxy.ts` — Next.js 16 proxy (replaces deprecated `middleware.ts`) adding `X-Robots-Tag: noindex, nofollow, noarchive` on private pitch routes and `/print-dossier`.
- `app/robots.ts` — Allows `/` and disallows `/gully-labs`, `/drip-club`, `/pitches/`, `/print-dossier`, and `/api/`.
- Custom `1200×630` Open Graph preview images via `next/og` at `app/opengraph-image.tsx`, `app/gully-labs/opengraph-image.tsx`, and `app/drip-club/opengraph-image.tsx`.

## Maintenance Playbook

### 1. Replace Placeholder Press Clip URLs
Open [`data/portfolio.ts`](data/portfolio.ts) and find `PRESS_ROOM_CLIPS`. For each of the 8 entries:
- Replace `url: "#replace-with-live-url"` with the live publication URL.
- Change `isPlaceholder: true` to `isPlaceholder: false`.

### 2. Swap the Editorial Portrait Photo
Drop a high-resolution `4:5` portrait (recommended `1600 × 2000 px`) at:
```text
public/images/shruti-portrait.jpg
```
`app/page.tsx` automatically detects `shruti-portrait.jpg` and replaces the placeholder SVG with zero code changes.

### 3. Export a Static 1-Page PDF Resume
1. Start the app and visit `/print-dossier` in Chrome or Safari.
2. Click **Print / Save as 1-Page PDF** (Paper: `A4`, Margins: `Default` / `12mm`, Headers & Footers: `Off`).
3. Save the exported PDF as:
   ```text
   public/Shruti-Shinde-PR-Resume.pdf
   ```
4. Open [`data/portfolio.ts`](data/portfolio.ts) and flip:
   ```ts
   export const HAS_STATIC_PDF = true;
   ```
Every `Download Resume (PDF)` button across the site switches immediately to a direct PDF download.

### 4. Configure Visit Alerts on Vercel
Copy `.env.example` to `.env.local` for local testing, or add the variables in **Vercel → Project Settings → Environment Variables**:
- **Telegram**: `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID`
- **Discord / Slack**: `ALERT_WEBHOOK_URL`

If no env vars are set, `POST /api/track` logs events cleanly to the server console without throwing errors. Common bots and link preview crawlers (`WhatsApp`, `LinkedInBot`, `Twitterbot`, `Slackbot`, etc.) are automatically ignored.

### 5. Exclude Your Own Device from Alerts
Visit once on each device/browser you use to test:
```text
https://shrutishinde.com/?ignore=true
```
This stores `shruti_ignore_tracking = "true"` in `localStorage` and silences all outgoing visit alerts from that browser. Visit `/?ignore=false` to re-enable testing.

### 6. Clone a New Pitch Room (e.g., `/comet`) in 15 Minutes
1. Duplicate `data/pitches/gully-labs.ts` → `data/pitches/comet.ts` and update `slug`, `issueNumber`, `preparedFor`, `brandName`, `diagnosisCards`, `strategicPlays`, `proofMapping`, and `cta`.
2. Create `app/comet/page.tsx` exporting `metadata` with `robots: { index: false, follow: false, nocache: true }` and rendering `<GullyLabsPitch config={COMET_PITCH} />` (or `<DripClubPitch config={COMET_PITCH} />` for obsidian theme).
3. Duplicate `app/gully-labs/opengraph-image.tsx` → `app/comet/opengraph-image.tsx` with Comet's title and subtitle.
4. Add `"/comet"` to `disallow` in `app/robots.ts` and `"/comet/:path*"` to `config.matcher` in `proxy.ts`.
5. Never link the new route from `/`.

## Local Development

```bash
npm install
npm run dev
npm run build
```

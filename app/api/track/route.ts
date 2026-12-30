import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const BOT_PATTERN =
  /bot|crawler|spider|slurp|whatsapp|linkedinbot|twitterbot|slackbot|facebookexternalhit|telegrambot|discordbot|preview|curl|headless/i;

interface TrackPayload {
  event?: string;
  route?: string;
  src?: string | null;
  meta?: Record<string, string | number | boolean | null | undefined>;
}

function parseDeviceLabel(userAgent: string): string {
  if (/ipad|tablet/i.test(userAgent)) return "Tablet";
  if (/mobile|iphone|android|ipod/i.test(userAgent)) return "Mobile";
  return "Desktop";
}

function safeDecode(value: string | null): string | null {
  if (!value) return null;
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export async function POST(request: NextRequest) {
  let payload: TrackPayload;

  try {
    payload = (await request.json()) as TrackPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const event = typeof payload.event === "string" ? payload.event.trim() : "";
  const route = typeof payload.route === "string" ? payload.route.trim() : "";

  if (!event || !route) {
    return NextResponse.json(
      { ok: false, error: "Missing event or route" },
      { status: 400 }
    );
  }

  const userAgent = request.headers.get("user-agent") ?? "";
  if (BOT_PATTERN.test(userAgent)) {
    return NextResponse.json({ ok: true, ignored: "bot" });
  }

  const city = safeDecode(request.headers.get("x-vercel-ip-city"));
  const region = safeDecode(request.headers.get("x-vercel-ip-region"));
  const country = safeDecode(request.headers.get("x-vercel-ip-country"));
  const locationParts = [city, region, country].filter(Boolean);
  const location = locationParts.length > 0 ? locationParts.join(", ") : "Local / Unknown";

  const device = parseDeviceLabel(userAgent);
  const source =
    typeof payload.src === "string" && payload.src.trim().length > 0
      ? payload.src.trim()
      : "direct";

  const metaEntries =
    payload.meta && typeof payload.meta === "object"
      ? Object.entries(payload.meta)
          .filter(([, val]) => val !== undefined && val !== null && val !== "")
          .map(([key, val]) => `${key}=${String(val)}`)
      : [];

  const metaSuffix = metaEntries.length > 0 ? ` | Meta: ${metaEntries.join(", ")}` : "";
  const message = `🔥 Pitch Room Alert: ${route} | Event: ${event} | Source: ${source} | Location: ${location} | Device: ${device}${metaSuffix}`;

  const telegramToken = process.env.TELEGRAM_BOT_TOKEN;
  const telegramChatId = process.env.TELEGRAM_CHAT_ID;
  const alertWebhookUrl = process.env.ALERT_WEBHOOK_URL;

  const deliveries: Array<Promise<Response>> = [];

  if (telegramToken && telegramChatId) {
    deliveries.push(
      fetch(`https://api.telegram.org/bot${telegramToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: telegramChatId,
          text: message,
          disable_web_page_preview: true,
        }),
      })
    );
  }

  if (alertWebhookUrl) {
    const isSlack = alertWebhookUrl.includes("hooks.slack.com");
    deliveries.push(
      fetch(alertWebhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isSlack ? { text: message } : { content: message }),
      })
    );
  }

  if (deliveries.length === 0) {
    console.info("[track]", message);
    return NextResponse.json({ ok: true, mode: "console", message });
  }

  try {
    await Promise.allSettled(deliveries);
    return NextResponse.json({ ok: true, mode: "webhook" });
  } catch (error) {
    console.error("[track] Webhook delivery error:", error);
    return NextResponse.json({ ok: true, mode: "webhook_error" });
  }
}

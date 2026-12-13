import { NextResponse, type NextRequest } from "next/server";
import { getSql } from "@/lib/db";
import { EVENT_TYPES, type TrackPayload } from "@/lib/events";

const BOT_RE = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|headless|lighthouse/i;

function clip(v: unknown, max = 200): string | null {
  if (typeof v !== "string") return null;
  const s = v.trim();
  return s ? s.slice(0, max) : null;
}

function deviceFrom(ua: string): string {
  if (/ipad|tablet|(android(?!.*mobile))/i.test(ua)) return "tablet";
  if (/mobi|iphone|android/i.test(ua)) return "mobile";
  return "desktop";
}

function header(req: NextRequest, name: string): string | null {
  const v = req.headers.get(name);
  if (!v) return null;
  try {
    return decodeURIComponent(v);
  } catch {
    return v;
  }
}

export async function POST(req: NextRequest) {
  const empty = new NextResponse(null, { status: 204 });
  const ua = req.headers.get("user-agent") ?? "";
  if (!ua || BOT_RE.test(ua)) return empty;

  const sql = getSql();
  if (!sql) return empty; // sem banco configurado (ex.: dev local)

  let body: Partial<TrackPayload>;
  try {
    body = JSON.parse(await req.text());
  } catch {
    return new NextResponse(null, { status: 400 });
  }

  if (!body.type || !EVENT_TYPES.includes(body.type)) return new NextResponse(null, { status: 400 });
  const path = clip(body.path, 300);
  if (!path || !path.startsWith("/") || path.startsWith("/admin")) return empty;

  let referrerHost: string | null = null;
  if (body.referrer) {
    try {
      const host = new URL(body.referrer).hostname.replace(/^www\./, "");
      if (host && host !== req.nextUrl.hostname.replace(/^www\./, "")) referrerHost = host.slice(0, 200);
    } catch {}
  }

  await sql`
    INSERT INTO events
      (type, label, path, visitor_id, session_id, referrer_host,
       utm_source, utm_medium, utm_campaign, device, city, region, country)
    VALUES
      (${body.type}, ${clip(body.label)}, ${path}, ${clip(body.visitorId, 64)}, ${clip(body.sessionId, 64)},
       ${referrerHost}, ${clip(body.utmSource, 100)}, ${clip(body.utmMedium, 100)}, ${clip(body.utmCampaign, 100)},
       ${deviceFrom(ua)}, ${header(req, "x-vercel-ip-city")}, ${header(req, "x-vercel-ip-country-region")},
       ${header(req, "x-vercel-ip-country")})
  `;
  return empty;
}

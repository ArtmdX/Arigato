import "server-only";
import { getSql } from "./db";

export const RANGES = [7, 30, 90] as const;
export type Range = (typeof RANGES)[number];

export type Kpis = { views: number; visitors: number; clicks: number; clickers: number; sessions: number; s50: number; s90: number; waSessions: number };
export type Daily = { day: string; views: number; clicks: number };
export type Ranked = { label: string; value: number };
export type RecentClick = { at: string; label: string | null; city: string | null; device: string | null; source: string | null };

export type Dashboard = {
  since: Date;
  current: Kpis;
  previous: Kpis;
  daily: Daily[];
  buttons: Ranked[];
  sources: Ranked[];
  devices: Ranked[];
  cities: Ranked[];
  faq: Ranked[];
  recent: RecentClick[];
};

const TZ = "America/Sao_Paulo";

export async function loadDashboard(days: Range): Promise<Dashboard | null> {
  const sql = getSql();
  if (!sql) return null;

  // Início do período: meia-noite de Brasília, (days - 1) dias atrás, para bater com o gráfico diário.
  const [{ since }] = (await sql`
    SELECT (((now() AT TIME ZONE ${TZ})::date - ${days - 1}::int)::timestamp AT TIME ZONE ${TZ}) AS since
  `) as { since: Date }[];
  const sinceD = new Date(since);
  const prevSince = new Date(sinceD.getTime() - days * 86_400_000);

  const kpis = (from: Date, to: Date) => sql`
    SELECT
      count(*) FILTER (WHERE type = 'page_view')::int                               AS views,
      count(DISTINCT visitor_id) FILTER (WHERE type = 'page_view')::int             AS visitors,
      count(*) FILTER (WHERE type = 'whatsapp_click')::int                          AS clicks,
      count(DISTINCT visitor_id) FILTER (WHERE type = 'whatsapp_click')::int        AS clickers,
      count(DISTINCT session_id) FILTER (WHERE type = 'page_view')::int             AS sessions,
      count(DISTINCT session_id) FILTER (WHERE type = 'scroll' AND label = '50')::int AS s50,
      count(DISTINCT session_id) FILTER (WHERE type = 'scroll' AND label = '90')::int AS s90,
      count(DISTINCT session_id) FILTER (WHERE type = 'whatsapp_click')::int        AS "waSessions"
    FROM events
    WHERE created_at >= ${from} AND created_at < ${to}
  `;

  const far = new Date(Date.now() + 86_400_000);

  const [cur, prev, daily, buttons, sources, devices, cities, faq, recent] = await Promise.all([
    kpis(sinceD, far),
    kpis(prevSince, sinceD),
    sql`
      WITH d AS (
        SELECT generate_series((now() AT TIME ZONE ${TZ})::date - ${days - 1}::int, (now() AT TIME ZONE ${TZ})::date, interval '1 day')::date AS day
      )
      SELECT to_char(d.day, 'YYYY-MM-DD') AS day,
             count(e.id) FILTER (WHERE e.type = 'page_view')::int      AS views,
             count(e.id) FILTER (WHERE e.type = 'whatsapp_click')::int AS clicks
      FROM d
      LEFT JOIN events e
        ON e.created_at >= ${sinceD} AND (e.created_at AT TIME ZONE ${TZ})::date = d.day
      GROUP BY d.day ORDER BY d.day
    `,
    sql`SELECT coalesce(label, '—') AS label, count(*)::int AS value FROM events
        WHERE type = 'whatsapp_click' AND created_at >= ${sinceD} GROUP BY 1 ORDER BY 2 DESC`,
    sql`SELECT coalesce(utm_source, referrer_host, 'Acesso direto') AS label, count(*)::int AS value FROM events
        WHERE type = 'page_view' AND created_at >= ${sinceD} GROUP BY 1 ORDER BY 2 DESC LIMIT 8`,
    sql`SELECT coalesce(device, 'desconhecido') AS label, count(DISTINCT visitor_id)::int AS value FROM events
        WHERE type = 'page_view' AND created_at >= ${sinceD} GROUP BY 1 ORDER BY 2 DESC`,
    sql`SELECT city || coalesce(' · ' || region, '') AS label, count(*)::int AS value FROM events
        WHERE type = 'page_view' AND city IS NOT NULL AND created_at >= ${sinceD} GROUP BY 1 ORDER BY 2 DESC LIMIT 8`,
    sql`SELECT label, count(*)::int AS value FROM events
        WHERE type = 'faq_open' AND label IS NOT NULL AND created_at >= ${sinceD} GROUP BY 1 ORDER BY 2 DESC`,
    sql`SELECT created_at AS at, label, city, device, coalesce(utm_source, referrer_host, 'Acesso direto') AS source FROM events
        WHERE type = 'whatsapp_click' ORDER BY created_at DESC LIMIT 15`,
  ]);

  return {
    since: sinceD,
    current: cur[0] as Kpis,
    previous: prev[0] as Kpis,
    daily: daily as Daily[],
    buttons: buttons as Ranked[],
    sources: sources as Ranked[],
    devices: devices as Ranked[],
    cities: cities as Ranked[],
    faq: faq as Ranked[],
    recent: (recent as { at: Date | string; label: string | null; city: string | null; device: string | null; source: string | null }[]).map(
      (r) => ({ ...r, at: new Date(r.at).toISOString() }),
    ),
  };
}

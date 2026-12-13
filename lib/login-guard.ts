import "server-only";
import { createHmac } from "node:crypto";
import { headers } from "next/headers";
import { getSql } from "./db";

const WINDOW_MINUTES = 15;
const MAX_FAILS_PER_IP = 5;
const MAX_FAILS_GLOBAL = 30; // contra ataque distribuído entre muitos IPs

export type GuardResult = { blocked: false } | { blocked: true; retryMinutes: number };

export async function clientIpHash() {
  const h = await headers();
  const ip = h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "desconhecido";
  return createHmac("sha256", process.env.ADMIN_SESSION_SECRET ?? "").update(ip).digest("base64url").slice(0, 32);
}

/** Verifica se o login está bloqueado para este IP (ou para todos). Lança erro se o banco falhar. */
export async function checkLoginAllowed(ipHash: string): Promise<GuardResult> {
  const sql = getSql();
  if (!sql) return { blocked: false }; // sem banco (dev local): sem limite
  const [row] = (await sql`
    SELECT
      count(*) FILTER (WHERE ip_hash = ${ipHash})::int AS ip_fails,
      count(*)::int                                     AS all_fails,
      min(created_at) FILTER (WHERE ip_hash = ${ipHash}) AS ip_oldest,
      min(created_at)                                   AS all_oldest
    FROM login_attempts
    WHERE success = false AND created_at > now() - make_interval(mins => ${WINDOW_MINUTES})
  `) as { ip_fails: number; all_fails: number; ip_oldest: string | null; all_oldest: string | null }[];

  const minutesLeft = (oldest: string | null) =>
    Math.max(1, Math.ceil((new Date(oldest ?? Date.now()).getTime() + WINDOW_MINUTES * 60_000 - Date.now()) / 60_000));

  if (row.ip_fails >= MAX_FAILS_PER_IP) return { blocked: true, retryMinutes: minutesLeft(row.ip_oldest) };
  if (row.all_fails >= MAX_FAILS_GLOBAL) return { blocked: true, retryMinutes: minutesLeft(row.all_oldest) };
  return { blocked: false };
}

export async function recordLoginAttempt(ipHash: string, success: boolean) {
  const sql = getSql();
  if (!sql) return;
  await sql`INSERT INTO login_attempts (ip_hash, success) VALUES (${ipHash}, ${success})`;
  if (success) await sql`DELETE FROM login_attempts WHERE ip_hash = ${ipHash} AND success = false`;
  await sql`DELETE FROM login_attempts WHERE created_at < now() - interval '7 days'`;
}

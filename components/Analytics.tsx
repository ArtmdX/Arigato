"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import type { EventType, TrackPayload } from "@/lib/events";

function randomId() {
  return crypto.randomUUID?.() ?? Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function storedId(storage: Storage, key: string) {
  try {
    let v = storage.getItem(key);
    if (!v) {
      v = randomId();
      storage.setItem(key, v);
    }
    return v;
  } catch {
    return undefined;
  }
}

/** Primeira origem da sessão: guardada para que cliques depois da navegação mantenham a UTM. */
function sessionAttribution() {
  try {
    const saved = sessionStorage.getItem("arg_attr");
    if (saved) return JSON.parse(saved) as Pick<TrackPayload, "referrer" | "utmSource" | "utmMedium" | "utmCampaign">;
    const q = new URLSearchParams(location.search);
    const attr = {
      referrer: document.referrer || undefined,
      utmSource: q.get("utm_source") ?? q.get("origem") ?? undefined,
      utmMedium: q.get("utm_medium") ?? undefined,
      utmCampaign: q.get("utm_campaign") ?? undefined,
    };
    sessionStorage.setItem("arg_attr", JSON.stringify(attr));
    return attr;
  } catch {
    return {};
  }
}

export function track(type: EventType, label?: string) {
  if (location.pathname.startsWith("/admin")) return;
  const payload: TrackPayload = {
    type,
    label,
    path: location.pathname,
    visitorId: storedId(localStorage, "arg_vid"),
    sessionId: storedId(sessionStorage, "arg_sid"),
    ...sessionAttribution(),
  };
  const body = JSON.stringify(payload);
  if (navigator.sendBeacon?.("/api/track", new Blob([body], { type: "application/json" }))) return;
  fetch("/api/track", { method: "POST", body, keepalive: true, headers: { "content-type": "application/json" } }).catch(() => {});
}

/**
 * Registra visitas e interações. Qualquer elemento com data-track="<tipo>" e
 * data-track-label="<rótulo>" gera um evento ao ser clicado; <details data-track="faq_open">
 * gera um evento ao ser aberto.
 */
export default function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/admin")) return;
    track("page_view");

    const reached = new Set<number>();
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (max <= 0) return;
      const pct = (scrollY / max) * 100;
      for (const mark of [50, 90]) {
        if (pct >= mark && !reached.has(mark)) {
          reached.add(mark);
          track("scroll", String(mark));
        }
      }
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-track]");
      if (!el || el.tagName === "DETAILS") return;
      track(el.dataset.track as EventType, el.dataset.trackLabel);
    };
    const onToggle = (e: Event) => {
      const el = e.target as HTMLDetailsElement;
      if (el.tagName === "DETAILS" && el.open && el.dataset.track) track(el.dataset.track as EventType, el.dataset.trackLabel);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("toggle", onToggle, true);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("toggle", onToggle, true);
    };
  }, []);

  return null;
}

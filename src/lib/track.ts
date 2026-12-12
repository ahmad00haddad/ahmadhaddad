import { supabase } from "@/integrations/supabase/client";

// Visitor analytics: logs to Supabase (site_events) and Microsoft Clarity.
// Safe no-op on the server, for the owner (localStorage no_track), and on admin pages.
type ClarityFn = (...args: unknown[]) => void;
type Meta = { title?: string; workId?: string };

function visitorId(): string {
  let id = localStorage.getItem("visitor_id");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("visitor_id", id);
  }
  return id;
}

export function track(event: string, meta: Meta = {}) {
  if (typeof window === "undefined") return;
  const path = window.location.pathname;
  if (/^\/(admin|auth)/.test(path) || localStorage.getItem("no_track")) return;

  const clarity = (window as unknown as { clarity?: ClarityFn }).clarity;
  if (clarity) {
    if (meta.title) clarity("set", event, meta.title);
    clarity("event", meta.title ? `${event}: ${meta.title}` : event);
  }

  let referrer: string | null = null;
  if (event === "page_view" && !sessionStorage.getItem("seen_ref")) {
    sessionStorage.setItem("seen_ref", "1");
    try {
      referrer = document.referrer ? new URL(document.referrer).hostname : "direct";
    } catch {
      referrer = "direct";
    }
  }

  // The query builder is lazy: it only sends when .then() is called.
  (supabase as any).from("site_events").insert({
    event,
    path,
    work_id: meta.workId ?? null,
    title: meta.title ?? null,
    visitor_id: visitorId(),
    referrer,
    device: window.innerWidth < 768 ? "mobile" : "desktop",
  }).then(
    () => undefined,
    () => undefined,
  );
}

// Measures the visible time spent on one page. Returns a cleanup for route changes.
// Seconds are stored in `title` of a "time_spent" row, so no schema change is needed.
export function trackTime(path: string): () => void {
  const now = () => (document.visibilityState === "visible" ? Date.now() : null);
  let startedAt = now();

  const flush = () => {
    if (startedAt === null) return;
    // Capped so a tab left open and forgotten does not skew the numbers.
    const ms = Math.min(Date.now() - startedAt, 30 * 60_000);
    startedAt = null;
    if (ms < 200 || /^\/(admin|auth)/.test(path) || localStorage.getItem("no_track")) return;

    // Plain fetch with keepalive: the request survives closing the tab.
    fetch(`${import.meta.env.VITE_SUPABASE_URL}/rest/v1/site_events`, {
      method: "POST",
      keepalive: true,
      headers: {
        apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        event: "time_spent",
        path,
        title: String(Math.ceil(ms / 1000)),
        visitor_id: visitorId(),
        device: window.innerWidth < 768 ? "mobile" : "desktop",
      }),
    }).catch(() => undefined);
  };

  const onVisibility = () => {
    if (document.visibilityState === "hidden") flush();
    else startedAt ??= Date.now();
  };
  const onShow = () => {
    startedAt ??= now();
  };

  document.addEventListener("visibilitychange", onVisibility);
  window.addEventListener("pagehide", flush);
  window.addEventListener("pageshow", onShow);
  return () => {
    flush();
    document.removeEventListener("visibilitychange", onVisibility);
    window.removeEventListener("pagehide", flush);
    window.removeEventListener("pageshow", onShow);
  };
}

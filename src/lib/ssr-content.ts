// Reads public site content while rendering on the server, so the first HTML already holds the
// real text (many crawlers never run JavaScript). In the browser it returns null and the hooks in
// use-settings.ts load the data as usual.
type PublicTable = "site_settings" | "works" | "services" | "clients";

const TTL_MS = 60_000;
const cache = new Map<PublicTable, { at: number; rows: unknown[] }>();

export async function loadForSsr<T>(table: PublicTable): Promise<T[] | null> {
  if (typeof window !== "undefined") return null;
  const hit = cache.get(table);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.rows as T[];

  const url = import.meta.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
  const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  const query =
    table === "site_settings"
      ? "select=key,value"
      : "select=*&published=eq.true&order=sort_order.asc,created_at.desc";
  try {
    const res = await fetch(`${url}/rest/v1/${table}?${query}`, {
      headers: { apikey: key },
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rows = (await res.json()) as T[];
    cache.set(table, { at: Date.now(), rows });
    return rows;
  } catch (error) {
    // The page still renders with its defaults and the browser loads the content itself.
    console.error(`[ssr-content] ${table} failed`, error);
    return null;
  }
}

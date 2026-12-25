import "server-only";

/**
 * The two Supabase functions the website may call (supabase/migrations/0002_website.sql in the dashboard project).
 * Only the publishable key is accepted: it can call those functions and nothing else. The secret key can read every
 * customer record, so it is refused here in case it is ever pasted in by mistake.
 */
export function supabaseConfig() {
  const url = process.env.SUPABASE_URL?.trim().replace(/\/+$/, ""), key = process.env.SUPABASE_PUBLISHABLE_KEY?.trim();
  if (!url || !key) return null;
  if (!key.startsWith("sb_publishable_")) {
    console.error("[supabase] SUPABASE_PUBLISHABLE_KEY must be the publishable key (sb_publishable_…). Supabase is ignored until it is.");
    return null;
  }
  return { url, key };
}

/** Calls one function and returns its answer. Throws when Supabase is not set up, slow, down or unhappy. */
export async function callSupabase(fn: string, timeoutMs: number, body?: object): Promise<unknown> {
  const config = supabaseConfig();
  if (!config) throw new Error("Supabase is not set up");
  const res = await fetch(`${config.url}/rest/v1/rpc/${fn}`, {
    method: body ? "POST" : "GET",
    headers: { apikey: config.key, ...(body && { "Content-Type": "application/json" }) },
    // toWellFormed: an emoji cut in half by a length limit would make the database refuse the whole request.
    body: body && JSON.stringify(body, (_, v) => (typeof v === "string" ? v.toWellFormed() : v)),
    cache: "no-store",
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) throw new Error(`Supabase answered ${res.status}`);
  return res.json();
}

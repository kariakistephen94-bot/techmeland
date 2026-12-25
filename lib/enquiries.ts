/**
 * Server-side handling shared by the quote and contact API routes:
 * same-origin check, a small rate limit, and delivery.
 *
 * INTEGRATION POINT — delivery. Set ENQUIRY_WEBHOOK_URL to any endpoint
 * that accepts a JSON POST. It is normally the Techmeland dashboard
 * (/api/webhooks/website), which turns each enquiry into a lead;
 * ENQUIRY_WEBHOOK_SECRET must match WEBSITE_ENQUIRY_SECRET there.
 * Until it is set:
 *   - development: the enquiry is validated and logged to the server
 *     console, and the response is flagged `placeholder: true` so the UI
 *     can say so.
 *   - production: the request is refused with a clear message, so an
 *     enquiry is never accepted and then silently dropped.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 8;
const hits = new Map<string, number[]>();

export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  if (!origin || !host) return true; // non-browser clients send no Origin
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export function rateLimited(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") || "local").split(",")[0].trim();
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

export function reference(prefix: string) {
  const stamp = Date.now().toString(36).toUpperCase().slice(-6);
  const rand = Math.random().toString(36).slice(2, 5).toUpperCase();
  return `${prefix}-${stamp}${rand}`;
}

export type Delivery = { ok: true; placeholder: boolean } | { ok: false; reason: "unconfigured" | "failed" };

export async function deliver(kind: "quote" | "contact", ref: string, payload: object): Promise<Delivery> {
  const url = process.env.ENQUIRY_WEBHOOK_URL;
  const body = { kind, reference: ref, receivedAt: new Date().toISOString(), ...payload };

  if (!url) {
    if (process.env.NODE_ENV === "production") return { ok: false, reason: "unconfigured" };
    console.info(`[enquiry:${kind}] ${ref} — no ENQUIRY_WEBHOOK_URL set, logged only`, body);
    return { ok: true, placeholder: true };
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(process.env.ENQUIRY_WEBHOOK_SECRET && { "x-techmeland-key": process.env.ENQUIRY_WEBHOOK_SECRET }) },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return { ok: true, placeholder: false };
  } catch (err) {
    console.error(`[enquiry:${kind}] ${ref} delivery failed`, err);
    return { ok: false, reason: "failed" };
  }
}

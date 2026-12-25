import { createHmac } from "node:crypto";
import { callSupabase, supabaseConfig } from "./supabase";

/**
 * Server-side handling shared by the quote and contact API routes:
 * same-origin check, a small rate limit, and delivery to the dashboard.
 *
 * An enquiry goes to the first of these that is set up:
 *   1. Supabase (SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, WEBSITE_ENQUIRY_SECRET):
 *      saved straight into the dashboard's database, where it shows up within
 *      about 30 seconds. Works from any host, even while the dashboard is off.
 *   2. ENQUIRY_WEBHOOK_URL: any endpoint that accepts a JSON POST, normally the
 *      dashboard's /api/webhooks/website when both run on the same machine.
 *      ENQUIRY_WEBHOOK_SECRET must match WEBSITE_ENQUIRY_SECRET there.
 *   3. Neither: in development it is logged and flagged `placeholder: true`; in
 *      production it is refused with a clear message.
 * A visitor is only thanked once the enquiry has been saved. If the chosen
 * route fails they are told so; it never falls through to another one.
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

const address = (req: Request) => (req.headers.get("x-forwarded-for") || "local").split(",")[0].trim();

/** A first, cheap limit. Each server instance counts on its own, so with Supabase the database enforces the real one. */
export function rateLimited(req: Request) {
  const ip = address(req);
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

export type Delivery = { ok: true; placeholder: boolean } | { ok: false; reason: "unconfigured" | "failed" | "busy" };

async function deliverToSupabase(req: Request, secret: string, body: { kind: string; reference: string }): Promise<Delivery> {
  // The database only ever sees a keyed hash of the visitor's address.
  const visitor = createHmac("sha256", secret).update(address(req)).digest("hex").slice(0, 32);
  for (let attempt = 1; ; attempt++) {
    try {
      const answer = (await callSupabase("website_enquiry", 6000, { p_secret: secret, p_enquiry: body, p_visitor: visitor })) as { ok?: boolean; reason?: string } | null;
      if (answer?.ok === true) return { ok: true, placeholder: false };
      console.error(`[enquiry:${body.kind}] ${body.reference} not saved: ${answer?.reason}`);
      return { ok: false, reason: answer?.reason === "busy" ? "busy" : "failed" };
    } catch (err) {
      console.error(`[enquiry:${body.kind}] ${body.reference} delivery failed (attempt ${attempt})`, (err as Error).message);
      // Safe to repeat: the database saves each reference once.
      if (attempt === 2) return { ok: false, reason: "failed" };
    }
  }
}

export async function deliver(req: Request, kind: "quote" | "contact", ref: string, payload: object): Promise<Delivery> {
  const url = process.env.ENQUIRY_WEBHOOK_URL;
  const body = { kind, reference: ref, receivedAt: new Date().toISOString(), ...payload };
  const secret = process.env.WEBSITE_ENQUIRY_SECRET?.trim();
  if (secret && supabaseConfig()) return deliverToSupabase(req, secret, body);

  if (!url) {
    if (process.env.NODE_ENV === "production") return { ok: false, reason: "unconfigured" };
    console.info(`[enquiry:${kind}] ${ref} — no delivery set up, logged only`, body);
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

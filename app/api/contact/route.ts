import { NextResponse } from "next/server";
import { deliver, rateLimited, reference, sameOrigin } from "@/lib/enquiries";
import { normalizeContact, validateContact } from "@/lib/validation";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ ok: false, message: "Request not allowed." }, { status: 403 });
  if (rateLimited(req))
    return NextResponse.json({ ok: false, message: "Too many requests. Please wait a few minutes and try again." }, { status: 429 });

  let raw: Record<string, unknown>;
  try {
    raw = await req.json();
    if (!raw || typeof raw !== "object") throw new Error("Invalid body");
  } catch {
    return NextResponse.json({ ok: false, message: "We couldn't read your message. Please try again." }, { status: 400 });
  }

  const ref = reference("TM");

  // Honeypot: answer as if it worked, deliver nothing.
  if (typeof raw.website === "string" && raw.website.trim()) return NextResponse.json({ ok: true, reference: ref });

  const input = normalizeContact(raw);
  const errors = validateContact(input);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, errors, message: "Please check the highlighted fields." }, { status: 422 });
  }

  const result = await deliver(req, "contact", ref, input);

  if (!result.ok) {
    if (result.reason === "busy") return NextResponse.json({ ok: false, message: "Too many requests. Please wait a few minutes and try again." }, { status: 429 });
    const message =
      result.reason === "unconfigured"
        ? "This form is not switched on yet, so nothing was sent. Please try again later."
        : "We couldn't send your message just now. Please try again in a moment.";
    return NextResponse.json({ ok: false, message }, { status: 503 });
  }

  return NextResponse.json({ ok: true, reference: ref, placeholder: result.placeholder });
}

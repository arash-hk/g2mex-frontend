/**
 * POST /api/contact (DESIGN.md › Contact › Delivery).
 * Validates the form and forwards it as JSON to the webhook in CONTACT_WEBHOOK_URL (an n8n workflow).
 * Without a webhook it answers 503, so the form never shows a success that did not happen.
 */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clip = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // honeypot: people never see this field, bots fill it
  if (clip(body.company, 200)) return Response.json({ ok: true });

  const name = clip(body.name, 120);
  const email = clip(body.email, 200);
  const idea = clip(body.idea, 4000);
  const service = clip(body.service, 120);
  const errors: Record<string, string> = {};
  if (!name) errors.name = "required";
  if (!EMAIL.test(email)) errors.email = "invalid";
  if (!idea) errors.idea = "required";
  if (Object.keys(errors).length) return Response.json({ ok: false, error: "invalid", fields: errors }, { status: 422 });

  const hook = process.env.CONTACT_WEBHOOK_URL;
  if (!hook) return Response.json({ ok: false, error: "not_configured" }, { status: 503 });

  try {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name, email, idea, service: service || null, source: "g2mex-landing", at: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return Response.json({ ok: false, error: "upstream" }, { status: 502 });
  } catch {
    return Response.json({ ok: false, error: "upstream" }, { status: 502 });
  }
  return Response.json({ ok: true });
}

import { validateContact, type ContactInput } from "@/lib/contact";

/**
 * Validates an enquiry and forwards it to CONTACT_WEBHOOK_URL (CRM, Zapier, Slack, etc.).
 * Without that variable the endpoint reports 503 so the UI never claims a false success.
 */
export async function POST(request: Request) {
  let body: Partial<ContactInput>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const input: ContactInput = {
    name: String(body.name ?? ""),
    email: String(body.email ?? ""),
    phone: String(body.phone ?? ""),
    company: String(body.company ?? ""),
    message: String(body.message ?? ""),
    website: String(body.website ?? ""),
  };

  // Bots fill hidden fields; accept silently without forwarding.
  if (input.website) return Response.json({ ok: true });

  const errors = validateContact(input);
  if (Object.keys(errors).length) return Response.json({ ok: false, error: "validation", errors }, { status: 422 });

  const target = process.env.CONTACT_WEBHOOK_URL;
  if (!target) return Response.json({ ok: false, error: "not_configured" }, { status: 503 });

  try {
    const res = await fetch(target, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: input.name.trim(),
        email: input.email.trim(),
        phone: input.phone.trim(),
        company: input.company.trim(),
        message: input.message.trim(),
        source: "dianapps.com homepage",
        receivedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) return Response.json({ ok: false, error: "upstream" }, { status: 502 });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false, error: "upstream" }, { status: 502 });
  }
}

/**
 * Cloudflare Pages Function: POST /api/contact
 *
 * Environment variables (Cloudflare Pages -> Settings -> Environment variables):
 *   RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL   (Resend)
 *   or CONTACT_WEBHOOK_URL                                 (any JSON webhook)
 *
 * With none of them set the endpoint answers 503 and the form tells the visitor
 * the form is not connected yet. It never reports a false success.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map();

function rateLimited(key) {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > MAX_PER_WINDOW;
}

function clean(value, max) {
  return String(value == null ? "" : value).trim().slice(0, max);
}

function json(body, status) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

export async function onRequestPost(context) {
  const { request, env } = context;

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "invalid_json" }, 400);
  }

  // Honeypot: bots fill hidden fields. Answer success, deliver nothing.
  if (clean(body.company, 40)) {
    return json({ ok: true, delivered: false }, 200);
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 160);
  const country = clean(body.country, 80);
  const service = clean(body.service, 120);
  const details = clean(body.details, 4000);

  if (!name || !EMAIL_PATTERN.test(email) || details.length < 5) {
    return json({ ok: false, error: "invalid_fields" }, 400);
  }

  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  if (rateLimited(ip)) {
    return json({ ok: false, error: "rate_limited" }, 429);
  }

  const submission = { name, email, country, service, details, receivedAt: new Date().toISOString() };

  try {
    if (env.CONTACT_WEBHOOK_URL) {
      const response = await fetch(env.CONTACT_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
      });
      if (!response.ok) return json({ ok: false, error: "webhook_failed" }, 502);
      return json({ ok: true, delivered: true }, 200);
    }

    if (env.RESEND_API_KEY && env.CONTACT_TO_EMAIL && env.CONTACT_FROM_EMAIL) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: env.CONTACT_FROM_EMAIL,
          to: [env.CONTACT_TO_EMAIL],
          reply_to: email,
          subject: `New project enquiry — ${name}${country ? ` (${country})` : ""}`,
          text: [
            `Name: ${name}`,
            `Email: ${email}`,
            `Country: ${country || "-"}`,
            `Service: ${service || "-"}`,
            "",
            details,
          ].join("\n"),
        }),
      });
      if (!response.ok) return json({ ok: false, error: "email_failed" }, 502);
      return json({ ok: true, delivered: true }, 200);
    }

    return json({ ok: false, error: "not_configured" }, 503);
  } catch {
    return json({ ok: false, error: "delivery_error" }, 502);
  }
}

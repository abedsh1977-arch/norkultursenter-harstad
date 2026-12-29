/* ==========================================================================
   NOR KULTURSENTER HARSTAD — SERVERLESS CONTACT EMAIL WORKER (Cloudflare)
   Routes bilingual (Norwegian + Arabic) contact form submissions directly
   to official mailboxes via Resend API without opening the visitor's mail app.
   - Strict CORS locked to https://norkultursenter.no
   - Enforces official 4-mailbox allowlist (post@, medlem@, styre@, sosialt@)
   - Explicitly rejects internal admin mailbox & enforces Honeypot + payload caps
   ========================================================================== */
const ALLOWED_ORIGINS = new Set([
  "https://norkultursenter.no",
  "https://www.norkultursenter.no"
]);

const DEPT_MAILBOXES = {
  general: "post@norkultursenter.no",
  membership: "medlem@norkultursenter.no",
  suggestions: "styre@norkultursenter.no",
  help: "sosialt@norkultursenter.no"
};

function corsHeaders(origin) {
  const allow = ALLOWED_ORIGINS.has(origin) ? origin : "https://norkultursenter.no";
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, X-Idempotency-Key",
    "Vary": "Origin"
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const headers = corsHeaders(origin);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }
    if (request.method !== "POST") {
      return new Response(JSON.stringify({ ok: false, error: "Method not allowed" }), {
        status: 405,
        headers: { ...headers, "Content-Type": "application/json" }
      });
    }
    if (origin && !ALLOWED_ORIGINS.has(origin)) {
      return new Response(JSON.stringify({ ok: false, error: "Forbidden origin" }), {
        status: 403,
        headers: { ...headers, "Content-Type": "application/json" }
      });
    }

    let payload;
    try {
      payload = await request.json();
    } catch {
      return new Response(JSON.stringify({ ok: false, error: "Invalid JSON" }), {
        status: 400,
        headers: { ...headers, "Content-Type": "application/json" }
      });
    }

    // Honeypot anti-spam trap
    if (payload && typeof payload.website_hp === "string" && payload.website_hp.trim().length > 0) {
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { ...headers, "Content-Type": "application/json" }
      });
    }

    const dept = String((payload && payload.department) || "general").toLowerCase();
    const targetEmail = DEPT_MAILBOXES[dept] || DEPT_MAILBOXES.general;
    const sender = (payload && payload.sender) || {};
    const senderEmail = String(sender.email || "").trim();
    const senderName = String(sender.fullName || "").trim().slice(0, 120);
    const subject = String((payload && payload.subject) || "[Nor Kultursenter] Ny melding").trim().slice(0, 180);
    const bodyText = String((payload && payload.body) || "").trim().slice(0, 8000);

    if (!senderName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail) || !bodyText) {
      return new Response(JSON.stringify({ ok: false, error: "Missing required fields" }), {
        status: 400,
        headers: { ...headers, "Content-Type": "application/json" }
      });
    }

    const apiKey = (env && env.RESEND_API_KEY) || "";
    const fromAddr = (env && env.FROM_EMAIL) || "Nor Kultursenter Harstad <noreply@norkultursenter.no>";
    if (!apiKey) {
      return new Response(JSON.stringify({ ok: false, error: "RESEND_API_KEY secret not configured" }), {
        status: 500,
        headers: { ...headers, "Content-Type": "application/json" }
      });
    }

    const rawIdem = String(request.headers.get("X-Idempotency-Key") || (payload && payload.idempotencyKey) || "").trim();
    const safeIdem = /^[A-Za-z0-9._:-]{8,128}$/.test(rawIdem) ? rawIdem : "";
    const resendHeaders = {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    };
    if (safeIdem) resendHeaders["Idempotency-Key"] = safeIdem;

    const mailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: resendHeaders,
      body: JSON.stringify({
        from: fromAddr,
        to: [targetEmail],
        reply_to: senderEmail,
        subject,
        text: bodyText
      })
    });

    if (!mailRes.ok) {
      return new Response(JSON.stringify({ ok: false, error: "Upstream mail delivery failed" }), {
        status: 502,
        headers: { ...headers, "Content-Type": "application/json" }
      });
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { ...headers, "Content-Type": "application/json" }
    });
  }
};

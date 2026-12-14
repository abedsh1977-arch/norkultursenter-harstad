/**
 * ============================================================================
 * NOR KULTURSENTER HARSTAD — VIPPS RECURRING (FASTE BETALINGER) WORKER TEMPLATE
 * Platform: Cloudflare Workers (Free Tier: 100,000 requests/day)
 *
 * Setup steps once Nor Kultursenter receives Vipps MobilePay API credentials:
 * 1. Create a free Cloudflare account -> Workers & Pages -> Create Worker.
 * 2. Paste this file into the Worker editor.
 * 3. Add Environment Secrets in Worker Settings -> Variables and Secrets:
 *      - VIPPS_CLIENT_ID
 *      - VIPPS_CLIENT_SECRET
 *      - VIPPS_SUBSCRIPTION_KEY   (Ocp-Apim-Subscription-Key)
 *      - VIPPS_MSN                (Merchant Serial Number)
 *      - VIPPS_API_BASE           ("https://api.vipps.no" for prod, "https://apitest.vipps.no" for test)
 *      - ALLOWED_ORIGIN           ("https://norkultursenter.no")
 * 4. Deploy and copy your Worker URL (e.g. https://nks-vipps.your-account.workers.dev)
 * 5. Paste that URL into Admin Panel -> Constants -> "Vipps Recurring API Endpoint".
 * ============================================================================
 */
export default {
  async fetch(request, env) {
    const allowedList = (env.ALLOWED_ORIGINS || env.ALLOWED_ORIGIN || "https://norkultursenter.no,https://abedsh1977-arch.github.io")
      .split(",").map((s) => s.trim()).filter(Boolean);
    const reqOrigin = (request.headers.get("Origin") || "").trim();
    const isAllowed = Boolean(reqOrigin && allowedList.includes(reqOrigin));
    const corsHeaders = {
      "Access-Control-Allow-Origin": isAllowed ? reqOrigin : allowedList[0],
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "no-store"
    };

    if (!isAllowed) {
      return new Response(JSON.stringify({ error: "Forbidden origin" }), {
        status: 403,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }
    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    try {
      const body = await request.json();
      const amountNok = Math.max(50, Math.min(50000, Math.round(Number(body.amountNok) || 200)));
      const purpose = String(body.purpose || "Fast giver – Nor Kultursenter Harstad").slice(0, 45);
      const apiBase = (env.VIPPS_API_BASE || "https://api.vipps.no").replace(/\/+$/, "");

      // Step 1: Fetch short-lived Vipps OAuth access token
      const tokRes = await fetch(`${apiBase}/accesstoken/get`, {
        method: "POST",
        headers: {
          "client_id": env.VIPPS_CLIENT_ID,
          "client_secret": env.VIPPS_CLIENT_SECRET,
          "Ocp-Apim-Subscription-Key": env.VIPPS_SUBSCRIPTION_KEY,
          "Merchant-Serial-Number": env.VIPPS_MSN
        }
      });
      if (!tokRes.ok) {
        return new Response(JSON.stringify({ error: "Vipps auth failed" }), {
          status: 502,
          headers: { ...corsHeaders, "Content-Type": "application/json" }
        });
      }
      const { access_token } = await tokRes.json();

      // Step 2: Create Vipps Recurring v3 Agreement (Monthly)
      const agRes = await fetch(`${apiBase}/recurring/v3/agreements`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${access_token}`,
          "Ocp-Apim-Subscription-Key": env.VIPPS_SUBSCRIPTION_KEY,
          "Merchant-Serial-Number": env.VIPPS_MSN,
          "Content-Type": "application/json",
          "Idempotency-Key": crypto.randomUUID(),
          "Vipps-System-Name": "NorKultursenterHarstad",
          "Vipps-System-Version": "10.62"
        },
        body: JSON.stringify({
          pricing: {
            type: "LEGACY",
            amount: amountNok * 100, // øre
            currency: "NOK"
          },
          interval: { unit: "MONTH", count: 1 },
          merchantRedirectUrl: `${allowedOrigin}/?open=donate&tab=recurring&status=ok`,
          merchantAgreementUrl: `${allowedOrigin}/?open=donate&tab=recurring`,
          productName: purpose,
          productDescription: `Månedlig fast gave (${amountNok} NOK/mnd) til Nor Kultursenter Harstad`,
          initialCharge: {
            amount: amountNok * 100,
            currency: "NOK",
            description: purpose,
            transactionType: "DIRECT_CAPTURE"
          }
        })
      });

      const agData = await agRes.json();
      if (!agRes.ok || !agData.vippsConfirmationUrl) {
        return new Response(JSON.stringify({ error: "Agreement creation failed", details: agData }), {
          status: 502,
          headers: { ...corsHeaders, "Content-Type": "application/json" }
        });
      }

      return new Response(JSON.stringify({
        agreementId: agData.agreementId,
        vippsConfirmationUrl: agData.vippsConfirmationUrl
      }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    } catch (err) {
      return new Response(JSON.stringify({ error: err.message || "Unexpected error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }
  }
};
